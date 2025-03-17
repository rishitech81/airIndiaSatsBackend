import model from "../../../models/index.js";
import { PAGINATION_LIMIT } from "../../../utils/constants.js";
import { paginationService } from "../../../services/index.js";
import { Sequelize, Op, col, fn } from "sequelize";

/**
 * careerList
 * @param req
 * @param res
 */
export const careerList = async (req, res, next) => {
  try {
    const reqBody = req.query;
    const searchName = reqBody.search_text ? reqBody.search_text.trim() : "";
    const searchCategory = reqBody.search_category ? reqBody.search_category.trim() : "";
    let resultData = [];
    const defautlPageNo = 1;
    const page = reqBody.page ? reqBody.page : defautlPageNo;
    const limit = reqBody.limit ? reqBody.limit : PAGINATION_LIMIT;
    const searchParams = {
      page: page,
      limit: limit,
    };
    let condition = {
      status: "active",
      job_status: "open",
    };
    const attributes = [
      "uuid",
      ["title", "job_title"],
      "job_no",
      "experience_level",
      "job_location",
      "job_type",
      "year_of_experience",
      "work_mode",
      "language_known",
      "responsibilities",
      "requirements",
      "no_of_vacancy",
      "is_urgently_needed",
    ];

    searchParams.sortOrderObj = [[Sequelize.literal("job.created_at"), "desc"]];
    if (searchCategory) {
      condition["experience_level"] = searchCategory;
    }
    const includeQuery = [];

    if (searchName) {
      //const arrName = searchName.split(" ");
      let orArr = [
        { title: { [Op.like]: `%${searchName}%` } },
        { job_no: { [Op.like]: `%${searchName}%` } },
      ];
      //   if (arrName.length > 1) {
      //     arrName.map((name) => {
      //       if (name) {
      //         orArr.push({ title: { [Op.like]: `%${name}%` } });
      //         orArr.push({ job_no: { [Op.like]: `%${name}%` } });
      //       }
      //     });
      //   }
      condition[Op.or] = orArr;
    }

    resultData = await paginationService.pagination(
      searchParams,
      model.job,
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
