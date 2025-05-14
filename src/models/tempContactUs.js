import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempContactUs extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ country, contactPurpose }) {
      // define association here
      this.hasOne(country, {
        foreignKey: "id",
        sourceKey: "country_id",
        constraints: true,
      });
      this.hasOne(contactPurpose, {
        foreignKey: "id",
        sourceKey: "purpose_type_id",
        constraints: true,
      });
    }
  }
  tempContactUs.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      contact_us_id: {
        type: DataTypes.BIGINT,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      company_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      country_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      purpose_type_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      message: {
        type: DataTypes.TEXT("long"),
      },
      site_language: {
        type: DataTypes.STRING,
        default: "en",
      },
      has_read: {
        type: DataTypes.ENUM("y", "n"),
        default: "n",
        allowNull: true,
      },
      earlier_data: {
        type: DataTypes.TEXT("long"),
      },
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
      modelName: "tempContactUs",
      tableName: TEMP_TABLES.CONTACT_US_TABLE,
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
  return tempContactUs;
};
