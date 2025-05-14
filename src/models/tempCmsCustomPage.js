import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempCmsCustomPage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate() {
      // define association here
    }
  }
  tempCmsCustomPage.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      custom_page_id: {
        type: DataTypes.BIGINT,
      },
      uuid: {
        type: DataTypes.STRING,
      },
      page_menu: DataTypes.STRING,
      page_title: DataTypes.STRING,
      slug_name: DataTypes.STRING,
      meta: DataTypes.STRING,
      display_text: DataTypes.STRING,
      file_path: DataTypes.STRING,
      blone_caption_text: DataTypes.STRING,
      blone_title: DataTypes.STRING,
      blone_short_quotes: DataTypes.STRING,
      blone_description: DataTypes.TEXT,
      blone_feature_list: DataTypes.TEXT("long"),
      blone_file_rec: DataTypes.STRING,
      blone_file_sqa_up: DataTypes.STRING,
      blone_file_sqa_dn: DataTypes.STRING,
      bltwo_strip_file: DataTypes.STRING,
      blthree_caption_text: DataTypes.STRING,
      blthree_title: DataTypes.STRING,
      blthree_description: DataTypes.TEXT,
      blthree_feature_list: DataTypes.TEXT("long"),
      blfour_caption_text: DataTypes.STRING,
      blfour_title: DataTypes.STRING,
      blfour_description: DataTypes.TEXT,
      blfour_feature_list: DataTypes.TEXT("long"),
      blfour_file: DataTypes.STRING,
      blfive_title: DataTypes.STRING,
      blfive_description: DataTypes.TEXT,
      blfive_feature_list: DataTypes.TEXT("long"),
      earlier_data: {
        type: DataTypes.TEXT("long"),
      },
      status: DataTypes.ENUM("active", "inactive"),
      created_by: {
        type: DataTypes.BIGINT,
      },
      created_at: DataTypes.DATE,
      updated_by: {
        type: DataTypes.BIGINT,
      },
      updated_at: DataTypes.DATE,
      // Custom deletedAt column
      customDeletedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: "deleted_at", // This is the actual column name in the database
      },
    },
    {
      sequelize,
      modelName: "tempCmsCustomPage",
      tableName: TEMP_TABLES.CMS_CUSTOM_PAGE_TABLE,
      paranoid: true,
      // If you want to give a custom name to the deletedAt column
      deletedAt: "customDeletedAt",
      // don't add the timestamp attributes (updatedAt, createdAt)
      //timestamps: false,
      createdAt: false,
      updatedAt: false,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
    },
  );
  return tempCmsCustomPage;
};
