import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {

  class jobApplicant extends Model {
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
        sourceKey:"job_id",
        constraints: true,
      });
    }
  }
  jobApplicant.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      job_id:{
        type: DataTypes.BIGINT,
        allowNull:false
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
      applicant_experience: {
        type: DataTypes.STRING,
      },
      applicant_details: {
        type: DataTypes.TEXT,
      },
      applicant_status: {
        type:DataTypes.ENUM("applied","under_review","shortlisted","interview_scheduled","interviewed","offer_extended","accepted","rejected","on_hold"),
        allowNull:false,
        defaultValue:"applied"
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
      status: {
        type:DataTypes.ENUM("active","inactive"),
        allowNull:false,
        defaultValue:"active"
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
      modelName: "jobApplicant",
      tableName: TABLES.JOB_APPLICANT_TABLE,
      paranoid: true,
      // If you want to give a custom name to the deletedAt column
      deletedAt: 'customDeletedAt',
      // don't add the timestamp attributes (updatedAt, createdAt)
      //timestamps: false,
      createdAt: false,
      updatedAt: false,
    },
  );
  return jobApplicant;
};
