import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class notification extends Model {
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
  notification.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      uuid: DataTypes.STRING,
      user_id: {
        type: DataTypes.BIGINT,
      },
      // type: {
      //   type: DataTypes.ENUM("system", "message", "alert", "update"),
      //   allowNull: false,
      //   defaultValue: "alert",
      // },
      type: {
        type: DataTypes.ENUM("system", "message", "alert", "update"),
        allowNull: false,
        defaultValue: "alert",
      },
      title: {
        type: DataTypes.STRING,
      },
      content: {
        type: DataTypes.TEXT("long"),
      },
      is_read: {
        type: DataTypes.ENUM("y", "n"),
        allowNull: false,
        defaultValue: "n",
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
      modelName: "notification",
      tableName: TABLES.NOTIFICATION_TABLE,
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
  return notification;
};
