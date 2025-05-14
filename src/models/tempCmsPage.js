import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempCmsPage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate() {
      // define association here
    }
  }
  tempCmsPage.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      cms_id: {
        type: DataTypes.INTEGER,
      },
      title: DataTypes.STRING,
      body: DataTypes.TEXT("long"),
      slug: DataTypes.STRING,
      meta: DataTypes.STRING,
      type: DataTypes.STRING,
      site_language: DataTypes.STRING,
      display_text: DataTypes.STRING,
      file_path: DataTypes.STRING,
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
      modelName: "tempCmsPage",
      tableName: TEMP_TABLES.CMS_PAGE_TABLE,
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
  return tempCmsPage;
};
