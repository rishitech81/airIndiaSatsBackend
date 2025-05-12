import model from "../../../models/index.js";
import { PAGINATION_LIMIT } from "../../../utils/constants.js";
import { paginationService } from "../../../services/index.js";
import { Sequelize, Op, col, fn } from "sequelize";
import { customDateTimeHelper } from "../../../helpers/index.js";

/**
 * tenderList
 * @param req
 * @param res
 */
export const tenderList = async (req, res, next) => {
  try {
    const reqBody = req.query;
    const searchName = reqBody.search_text ? reqBody.search_text.trim() : "";
    const searchCategory = reqBody.search_category ? reqBody.search_category.trim() : "";
    let resultData = [];
    const defautlPageNo = 1;
    const page = reqBody.page ? reqBody.page : defautlPageNo;
    const limit = reqBody.limit ? reqBody.limit : PAGINATION_LIMIT;
    const currentDate = await customDateTimeHelper.getCurrentDateTime("YYYY-MM-DD");
    const searchParams = {
      page: page,
      limit: limit,
    };
    let condition = {
      status: "active",
      //tender_status: "open",
    };
    const attributes = [
      "uuid",
      ["name", "tender_name"],
      ["description", "tender_description"],
      [fn("REPLACE", col("tenderCategory.name"), "Both", ""), "category_name"],
      //"tender_status",
      // [
      //   Sequelize.literal(
      //     `CASE
      //       WHEN tender_status = 'open' THEN 'Open'
      //       WHEN tender_status = 'closed' THEN 'Closed'
      //       ELSE ''
      //      END`,
      //   ),
      //   "tender_status",
      // ],
      [
        Sequelize.literal(
          `CASE 
            WHEN (
                (start_at <= '${currentDate}' AND end_at >= '${currentDate}') AND corrigendum_tender = 'no'
            ) THEN 'Open'
             WHEN (
                (start_at > '${currentDate}') AND corrigendum_tender = 'no'
            ) THEN null
            WHEN (
                (corrigendum_start_at <= '${currentDate}' AND corrigendum_end_at >= '${currentDate}') AND corrigendum_tender = 'yes'
            ) THEN 'Open'
            WHEN (
                (corrigendum_start_at > '${currentDate}') AND corrigendum_tender = 'yes'
            ) THEN null
            ELSE 'Closed'
          END`,
        ),
        "tender_status",
      ],
      "start_at",
      "end_at",
      [fn("REPLACE", col("attachment"), `public/uploads/`, `public/`), "attachment"],
      "corrigendum_tender",
      "corrigendum_start_at",
      "corrigendum_end_at",
      [
        fn("REPLACE", col("corrigendum_attachment"), `public/uploads/`, `public/`),
        "corrigendum_attachment",
      ],
    ];

    searchParams.sortOrderObj = [[Sequelize.literal("tender.created_at"), "desc"]];
    let includeCon = { status: "active" };
    if (searchCategory) {
      includeCon["uuid"] = searchCategory;
    }
    const includeQuery = [
      {
        model: model.tenderCategory,
        attributes: [],
        where: includeCon,
        required: true,
      },
    ];

    if (searchName) {
      //const arrName = searchName.split(" ");
      let orArr = [
        { name: { [Op.like]: `%${searchName}%` } },
        { tender_no: { [Op.like]: `%${searchName}%` } },
        { description: { [Op.like]: `%${searchName}%` } },
      ];
      //   if (arrName.length > 1) {
      //     arrName.map((name) => {
      //       if (name) {
      //         orArr.push({ name: { [Op.like]: `%${name}%` } });
      //         orArr.push({ tender_no: { [Op.like]: `%${name}%` } });
      //         orArr.push({ description: { [Op.like]: `%${name}%` } });
      //       }
      //     });
      //   }
      condition[Op.or] = orArr;
    }

    condition[Op.and] = {
      [Op.or]: [
        {
          start_at: {
            [Op.lte]: currentDate, // Start date is less than or equal to current date
          },
          end_at: {
            [Op.gte]: currentDate, // End date is greater than or equal to current date
          },
          corrigendum_tender: "no",
        },
        {
          corrigendum_start_at: {
            [Op.lte]: currentDate, // Start date is less than or equal to current date
          },
          corrigendum_end_at: {
            [Op.gte]: currentDate, // End date is greater than or equal to current date
          },
          corrigendum_tender: "yes",
        },
      ],
    };

    resultData = await paginationService.pagination(
      searchParams,
      model.tender,
      includeQuery,
      condition,
      attributes,
    );

    res.ok({
      page: page,
      limit: limit,
      total_records: resultData.count,
      total_pages: resultData.count > 0 ? Math.ceil(resultData.count / limit) : 0,
      results: resultData.rows,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
