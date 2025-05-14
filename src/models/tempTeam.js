import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempTeam extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({}) {
      // define association here
      // this.hasMany(awardImage, {
      //   foreignKey: "award_id",
      //   constraints: true,
      // });
    }
  }
  tempTeam.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      team_id: {
        type: DataTypes.BIGINT,
      },
      uuid: DataTypes.STRING,
      member_name: {
        type: DataTypes.STRING,
      },
      designation: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.TEXT("long"),
      },
      slug_name: {
        type: DataTypes.STRING,
      },
      list_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      file_path: {
        type: DataTypes.TEXT,
      },
      facebook_link: {
        type: DataTypes.TEXT,
      },
      linkedin_link: {
        type: DataTypes.TEXT,
      },
      twitter_link: {
        type: DataTypes.TEXT,
      },
      earlier_data: {
        type: DataTypes.TEXT("long"),
      },
      status: {
        type: DataTypes.ENUM("active", "inactive"),
        allowNull: false,
        defaultValue: "active",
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
      modelName: "tempTeam",
      tableName: TEMP_TABLES.TEAM_TABLE,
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
  return tempTeam;
};
