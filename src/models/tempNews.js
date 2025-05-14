import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempNews extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ newsImage, usersActivity }) {
      //define association here
      // this.hasMany(newsImage, {
      //   foreignKey: "news_id",
      //   constraints: true,
      // });
      // this.hasMany(usersActivity, {
      //   foreignKey: "item_id",
      //   sourceKey: "id",
      //   constraints: true,
      // });
    }
  }
  tempNews.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      news_id: {
        type: DataTypes.BIGINT,
      },
      uuid: DataTypes.STRING,
      title: {
        type: DataTypes.STRING,
      },
      type: {
        type: DataTypes.STRING,
      },
      short_description: {
        type: DataTypes.TEXT,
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
      website_link: {
        type: DataTypes.TEXT,
      },
      published_at: DataTypes.DATE,
      earlier_data: {
        type: DataTypes.TEXT("long"),
      },
      news_image: {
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
      modelName: "tempNews",
      tableName: TEMP_TABLES.NEWS_TABLE,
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
  return tempNews;
};
