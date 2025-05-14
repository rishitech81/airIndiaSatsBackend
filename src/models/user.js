import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class user extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ emailTemplate, userRole }) {
      // define association here
      this.hasMany(emailTemplate, {
        foreignKey: "created_by",
        constraints: true,
      });

      this.hasOne(userRole, {
        foreignKey: "user_id",
        constraints: true,
      });
    }
  }
  user.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      uuid: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      username: {
        type: DataTypes.STRING,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      last_name: DataTypes.STRING,
      gender: DataTypes.STRING,
      api_token: DataTypes.STRING,
      last_login_at: DataTypes.DATE,
      reset_password_code: DataTypes.STRING,
      reset_password_code_exp: DataTypes.DATE,
      avatar: DataTypes.STRING,
      language: DataTypes.STRING,
      withdrawal_reason: DataTypes.TEXT,
      remember_token: DataTypes.STRING,
      status: DataTypes.ENUM("active", "inactive", "withdrawal"),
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
      modelName: "user",
      tableName: TABLES.USER_TABLE,
      indexes: [
        // Create a unique index on email
        {
          name: "user_email",
          unique: true,
          fields: ["email"],
        },
        {
          name: "user_uuid",
          unique: true,
          fields: ["uuid"],
        },
        {
          name: "user_username",
          unique: true,
          fields: ["username"],
        },
        {
          fields: ["id"],
        },
      ],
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
  return user;
};
