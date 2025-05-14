import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class userRole extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ user, role, rolePermission }) {
      // define association here
      this.hasOne(user, {
        foreignKey: "id",
        sourceKey: "user_id",
        constraints: true,
      });

      this.hasOne(role, {
        foreignKey: "id",
        sourceKey: "role_id",
        constraints: true,
      });

      this.hasMany(rolePermission, {
        foreignKey: "user_role_id",
        constraints: true,
      });
    }
  }
  userRole.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: DataTypes.INTEGER,
      role_id: DataTypes.INTEGER,
      status: DataTypes.STRING,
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
      modelName: "userRole",
      tableName: TABLES.USER_ROLE_TABLE,
      // don't add the timestamp attributes (updatedAt, createdAt)
      paranoid: true,
      // If you want to give a custom name to the deletedAt column
      deletedAt: "customDeletedAt",
      //timestamps: false,
      createdAt: false,
      updatedAt: false,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
    },
  );
  return userRole;
};
