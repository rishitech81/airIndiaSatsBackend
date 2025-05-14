import { Model } from "sequelize";
import { TABLES } from "../utils/constants.js";

export default (sequelize, DataTypes) => {
  class contentModificationRequest extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({
      user,
      tempTeam,
      tempClient,
      tempGallery,
      tempService,
      tempContactUs,
      tempAward,
      tempNews,
      tempBlog,
      tempTender,
      tempJob,
      tempJobApplicant,
      tempCredential,
      tempCredentialCategory,
      tempCertificate,
      tempContactPurpose,
      tempCmsCustomPage,
      tempFaq,
      tempFaqCategory,
      tempCmsPage,
      tempSitePage,
      tempSiteSetting,
      tempSiteSettingInfo,
    }) {
      // define association here
      this.hasOne(tempTeam, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "teams", // Condition to filter
        },
      });

      this.hasOne(tempClient, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "clients", // Condition to filter
        },
      });

      this.hasOne(tempGallery, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "galleries", // Condition to filter
        },
      });

      this.hasOne(tempService, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "services", // Condition to filter
        },
      });

      this.hasOne(tempContactUs, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "enquiry", // Condition to filter
        },
      });

      this.hasOne(tempAward, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "awards", // Condition to filter
        },
      });

      this.hasOne(tempNews, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "news", // Condition to filter
        },
      });

      this.hasOne(tempBlog, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "blogs", // Condition to filter
        },
      });

      this.hasOne(tempTender, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "tenders", // Condition to filter
        },
      });

      this.hasOne(tempJob, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "jobs", // Condition to filter
        },
      });

      this.hasOne(tempJobApplicant, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "job_applicants", // Condition to filter
        },
      });

      this.hasOne(tempCredential, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "credentials", // Condition to filter
        },
      });

      this.hasOne(tempCredentialCategory, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "credential_categories", // Condition to filter
        },
      });

      this.hasOne(tempCertificate, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "certificates", // Condition to filter
        },
      });

      this.hasOne(tempContactPurpose, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "contact_purposes", // Condition to filter
        },
      });

      this.hasOne(tempCmsCustomPage, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "pages", // Condition to filter
        },
      });

      this.hasOne(tempFaq, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "faqs", // Condition to filter
        },
      });

      this.hasOne(tempFaqCategory, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "faq_categories", // Condition to filter
        },
      });

      this.hasOne(tempCmsPage, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "custom_pages", // Condition to filter
        },
      });

      this.hasOne(tempSitePage, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "page_content", // Condition to filter
        },
      });

      this.hasOne(tempSiteSetting, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "home_page", // Condition to filter
        },
      });
      this.hasOne(tempSiteSettingInfo, {
        foreignKey: "id",
        sourceKey: "temp_id",
        constraints: true,
        scope: {
          "$contentModificationRequest.request_for$": "site_info", // Condition to filter
        },
      });

      this.hasOne(user, {
        as: "createdBy",
        foreignKey: "id",
        sourceKey: "created_by",
        constraints: true,
      });

      this.hasOne(user, {
        as: "updateBy",
        foreignKey: "id",
        sourceKey: "updated_by",
        constraints: true,
      });
    }
  }
  contentModificationRequest.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      uuid: DataTypes.STRING,
      temp_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      request_for: {
        type: DataTypes.ENUM(
          "awards",
          "blogs",
          "certificates",
          "clients",
          "contact_purposes",
          "contact_us",
          "enquiry",
          "credentials",
          "credential_categories",
          "custom_pages",
          "faqs",
          "faq_categories",
          "galleries",
          "jobs",
          "job_applicants",
          "news",
          "partners",
          "services",
          "site_pages",
          "pages",
          "site_settings",
          "teams",
          "tenders",
          "tender_categories",
          "page_content",
          "home_page",
          "site_info",
        ),
      },
      action_type: {
        type: DataTypes.ENUM("add", "edit", "delete"),
      },
      comment: DataTypes.TEXT,
      status: {
        type: DataTypes.ENUM("pending", "approved", "rejected"),
        allowNull: false,
        defaultValue: "pending",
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
      modelName: "contentModificationRequest",
      tableName: TABLES.CONTENT_MODIFICATION_REQUEST_TABLE,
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
  return contentModificationRequest;
};
