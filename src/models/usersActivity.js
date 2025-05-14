import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class usersActivity extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ news }) {
      // define association here
      this.belongsTo(news, {
        as: "newsLog",
        foreignKey: "item_id", // The foreign key in the current model
        targetKey: "id", // The primary key in the 'news' model
        constraints: true, // Enforces foreign key constraints
      });
    }
  }
  usersActivity.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: DataTypes.BIGINT,
      user_session_id: DataTypes.STRING,
      item_id: DataTypes.BIGINT,
      type: DataTypes.ENUM("news"),
      event_type: DataTypes.ENUM("view", "download", "add", "update", "delete"),
      details: DataTypes.JSON,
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
      modelName: "usersActivity",
      tableName: TABLES.USERS_ACTIVITY_TABLE,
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
  return usersActivity;
};
