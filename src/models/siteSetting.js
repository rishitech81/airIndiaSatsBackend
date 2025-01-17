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
      site_name: DataTypes.STRING,
      site_email: DataTypes.STRING,
      site_mobile: DataTypes.STRING,
      site_logo: DataTypes.STRING,
      site_address: DataTypes.STRING,
      mission: DataTypes.TEXT("long"),
      vission: DataTypes.TEXT("long"),
      gse_fleet_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      tons_of_cargo_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      employees_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM("active", "inactive", "deleted"),
        defaultValue: "active",
      },
      created_by: DataTypes.INTEGER,
      created_at: DataTypes.DATE,
      updated_by: DataTypes.INTEGER,
      updated_at: DataTypes.DATE,
      deleted_by: DataTypes.INTEGER,
      deleted_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "siteSettig",
      tableName: TABLES.SITE_SETTING,
      // don't add the timestamp attributes (updatedAt, createdAt)
      timestamps: false,
      createdAt: false,
      updatedAt: false,
    },
  );
  return siteSettig;
};
