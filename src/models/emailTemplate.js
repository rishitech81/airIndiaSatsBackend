import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class emailTemplate extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ user }) {
      // define association here
      this.hasOne(user, {
        as: "createdByUser",
        foreignKey: "id",
        sourceKey: "created_by",
        constraints: true,
      });
      this.hasOne(user, {
        as: "updatedByUser",
        foreignKey: "id",
        sourceKey: "updated_by",
        constraints: true,
      });
    }
  }
  emailTemplate.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      display_name: DataTypes.STRING,
      file_name: DataTypes.STRING,
      subject: DataTypes.STRING,
      content: {
        type: DataTypes.TEXT("long"),
      },
      action: DataTypes.STRING,
      site_language: DataTypes.STRING,
      status: DataTypes.STRING,
      created_by: {
        type: DataTypes.BIGINT,
      },
      created_at: DataTypes.DATE,
      updated_by: {
        type: DataTypes.BIGINT,
      },
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "emailTemplate",
      tableName: TABLES.EMAIL_TEMPLATE_TABLE,
      // don't add the timestamp attributes (updatedAt, createdAt)
      timestamps: false,
      createdAt: false,
      updatedAt: false,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
    },
  );
  return emailTemplate;
};
