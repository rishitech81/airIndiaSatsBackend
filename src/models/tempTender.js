import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempTender extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ tenderCategory }) {
      // define association here
      // this.hasMany(emailTemplate, {
      //   foreignKey: "created_by",
      //   constraints: true,
      // });

      this.hasOne(tenderCategory, {
        foreignKey: "id",
        sourceKey: "tender_category_id",
        constraints: true,
      });
    }
  }
  tempTender.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      tender_id: {
        type: DataTypes.BIGINT,
      },
      uuid: DataTypes.STRING,
      tender_category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.TEXT,
      },
      tender_no: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.TEXT("long"),
      },
      start_at: DataTypes.DATEONLY,
      end_at: DataTypes.DATEONLY,
      attachment: {
        type: DataTypes.TEXT,
      },
      corrigendum_tender: {
        type: DataTypes.ENUM("yes", "no"),
        allowNull: false,
        defaultValue: "no",
      },
      corrigendum_start_at: DataTypes.DATEONLY,
      corrigendum_end_at: DataTypes.DATEONLY,
      corrigendum_attachment: {
        type: DataTypes.TEXT,
      },
      tender_status: {
        type: DataTypes.ENUM("open", "closed"),
        allowNull: false,
        defaultValue: "closed",
      },
      list_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM("approved", "rejected", "pending"),
        allowNull: false,
        defaultValue: "pending",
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
      modelName: "tempTender",
      tableName: TEMP_TABLES.TENDER_TABLE,
      paranoid: true,
      // If you want to give a custom name to the deletedAt column
      deletedAt: "customDeletedAt",
      // don't add the timestamp attributes (updatedAt, createdAt)
      //timestamps: false,
      createdAt: false,
      updatedAt: false,
    },
  );
  return tempTender;
};
