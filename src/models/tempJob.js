import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempJob extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ jobApplicant }) {
      // define association here
      // this.hasMany(jobApplicant, {
      //   foreignKey: "job_id",
      //   constraints: true,
      // });
      // this.hasOne(permission, {
      //   foreignKey: "permission_id",
      //   constraints: true,
      // });
    }
  }
  tempJob.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      job_id: {
        type: DataTypes.BIGINT,
      },
      uuid: DataTypes.STRING,
      title: {
        type: DataTypes.STRING,
      },
      job_no: {
        type: DataTypes.STRING,
      },
      experience_level: {
        type: DataTypes.STRING,
      },
      job_location: {
        type: DataTypes.TEXT,
      },
      job_type: {
        type: DataTypes.STRING,
      },
      year_of_experience: {
        type: DataTypes.STRING,
      },
      work_mode: {
        type: DataTypes.STRING,
      },
      language_known: {
        type: DataTypes.TEXT,
      },
      salary: {
        type: DataTypes.DOUBLE,
      },
      currency_name: {
        type: DataTypes.STRING,
      },
      is_salary_not_disclosed: {
        type: DataTypes.ENUM("yes", "no"),
        allowNull: false,
        defaultValue: "no",
      },
      no_of_vacancy: {
        type: DataTypes.INTEGER,
      },
      responsibilities: {
        type: DataTypes.TEXT("long"),
      },
      requirements: {
        type: DataTypes.TEXT("long"),
      },
      is_urgently_needed: {
        type: DataTypes.ENUM("yes", "no"),
        allowNull: false,
        defaultValue: "no",
      },
      job_status: {
        type: DataTypes.ENUM("open", "closed"),
        allowNull: false,
        defaultValue: "closed",
      },
      list_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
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
      modelName: "tempJob",
      tableName: TEMP_TABLES.JOB_TABLE,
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
  return tempJob;
};
