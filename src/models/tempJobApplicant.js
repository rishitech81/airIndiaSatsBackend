import { Model } from "sequelize";
import { TEMP_TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class tempJobApplicant extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ job }) {
      // define association here
      // this.hasMany(awardImage, {
      //   foreignKey: "award_id",
      //   constraints: true,
      // });

      this.hasOne(job, {
        foreignKey: "id",
        sourceKey: "job_id",
        constraints: true,
      });
    }
  }
  tempJobApplicant.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      job_applicant_id: {
        type: DataTypes.BIGINT,
      },
      job_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      applicant_name: {
        type: DataTypes.STRING,
      },
      applicant_email: {
        type: DataTypes.STRING,
      },
      applicant_mobile: {
        type: DataTypes.STRING,
      },
      applicant_address: {
        type: DataTypes.TEXT,
      },
      applicant_experience: {
        type: DataTypes.STRING,
      },
      applicant_details: {
        type: DataTypes.TEXT,
      },
      applicant_status: {
        type: DataTypes.ENUM(
          "applied",
          "under_review",
          "shortlisted",
          "interview_scheduled",
          "interviewed",
          "offer_extended",
          "accepted",
          "rejected",
          "on_hold",
        ),
        allowNull: false,
        defaultValue: "applied",
      },
      remarks: {
        type: DataTypes.TEXT,
      },
      file_name: {
        type: DataTypes.STRING,
      },
      file_path: {
        type: DataTypes.TEXT,
      },
      is_available_face_to_face: {
        type: DataTypes.ENUM("y", "n"),
        allowNull: true,
      },
      is_ready_to_relocate: {
        type: DataTypes.ENUM("y", "n"),
        allowNull: true,
      },
      highest_qualifiction: {
        type: DataTypes.STRING,
      },
      name_of_institute: {
        type: DataTypes.STRING,
      },
      date_of_completion: {
        type: DataTypes.DATEONLY,
      },
      company_name: {
        type: DataTypes.STRING,
      },
      position_holding: {
        type: DataTypes.STRING,
      },
      last_working_day: {
        type: DataTypes.DATEONLY,
      },
      reason_of_leaving: {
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
      modelName: "tempJobApplicant",
      tableName: TEMP_TABLES.JOB_APPLICANT_TABLE,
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
  return tempJobApplicant;
};
