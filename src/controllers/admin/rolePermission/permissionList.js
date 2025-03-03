import model from "../../../models/index.js";
import { PAGINATION_LIMIT } from "../../../utils/constants.js";
import { paginationService } from "../../../services/index.js";
import { Sequelize, Op, col } from "sequelize";

/**
 * permissionList
 * @param req
 * @param res
 */
export const permissionList = async (req, res, next) => {
  try {
    const reqBody = req.query;

    const rolePermission = reqBody.role ? reqBody.role : "";

    let condition = {};

    const attributes = [
      "id",
      "name",
      "email",
      "message",
      "has_read",
      "country_id",
      [col("country.country_name"), "country_name"],
      "purpose_type_id",
      [col("contactPurpose.name"), "purpose_type"],
      "remarks",
      "company_name",
      "created_at",
    ];

    if (sortOrder && sortBy == "name") {
      searchParams.sortOrderObj = [[Sequelize.literal("name"), sortOrder]];
    } else if (sortOrder && sortBy == "created_at") {
      searchParams.sortOrderObj = [[Sequelize.literal("created_at"), sortOrder]];
    } else {
      searchParams.sortOrderObj = [[Sequelize.literal("created_at"), sortOrder]];
    }

    const includeQuery = [
      {
        model: model.country,
        attributes: [],
        //where: { status: "active" },
        required: false,
      },
      {
        model: model.contactPurpose,
        attributes: [],
        required: false,
      },
    ];
    if (searchName) {
      let orArr = [
        { name: { [Op.like]: `%${searchName}%` } },
        { email: { [Op.like]: `%${searchName}%` } },
        { message: { [Op.like]: `%${searchName}%` } },
        { company_name: { [Op.like]: `%${searchName}%` } },
      ];

      condition[Op.or] = orArr;
    }

    resultData = await paginationService.pagination(
      searchParams,
      model.contactUs,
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
