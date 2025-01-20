import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class siteSettig extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate() {
      // define association here
    }
  }
  siteSettig.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      setting_name: DataTypes.STRING,
      key_name: DataTypes.STRING,
      setting_value: {
        type: DataTypes.TEXT('long'),
      },
      status: {
        type: DataTypes.ENUM("active", "inactive"),
        defaultValue: "active",
      },
      created_by: {
        type: DataTypes.BIGINT
      },
      created_at: DataTypes.DATE,
      updated_by: {
        type: DataTypes.BIGINT
      },
      updated_at: DataTypes.DATE,
      // Custom deletedAt column
      customDeletedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'deleted_at', // This is the actual column name in the database
      }
    },
    {
      sequelize,
      modelName: "siteSettig",
      tableName: TABLES.SITE_SETTING,
      paranoid: true,
      // If you want to give a custom name to the deletedAt column
      deletedAt: 'customDeletedAt',
      // don't add the timestamp attributes (updatedAt, createdAt)
      //timestamps: false,
      createdAt: false,
      updatedAt: false,
    },
  );
  return siteSettig;
};
