import Sequelize from "sequelize";
import { sequelize } from "../config/index.js";
// import * as emailTemplate from "./emailTemplate.js";
// import * as user from "./user.js";
// import * as siteSetting from "./siteSetting.js";
// import * as userRole from "./userRole.js";
// import * as role from "./role.js";
// import * as cmsPage from "./cmsPage.js";
// import * as contactUs from "./contactUs.js";
// import * as menu from "./menu.js";
// import * as service from "./service.js";
// import * as certificate from "./certificate.js";
// import * as permission from "./permission.js";
// import * as rolePermission from "./rolePermission.js";
// import * as faqCategory from "./faqCategory.js";
// import * as faq from "./faq.js";
// import * as award from "./award.js";
// import * as awardImage from "./awardImage.js";

const allModel = {
  emailTemplate: await import("./emailTemplate.js"),
  user: await import("./user.js"),
  siteSetting: await import("./siteSetting.js"),
  userRole: await import("./userRole.js"),
  role: await import("./role.js"),
  cmsPage: await import("./cmsPage.js"),
  contactUs: await import("./contactUs.js"),
  menu: await import("./menu.js"),
  service: await import("./service.js"),
  certificate: await import("./certificate.js"),
  permission: await import("./permission.js"),
  rolePermission: await import("./rolePermission.js"),
  faqCategory: await import("./faqCategory.js"),
  faq: await import("./faq.js"),
  award: await import("./award.js"),
  awardImage: await import("./awardImage.js"),
  job: await import("./job.js"),
  jobApplicant: await import("./jobApplicant.js"),
  tender: await import("./tender.js"),
  tenderCategory: await import("./tenderCategory.js"),
  client: await import("./client.js"),
  blog: await import("./blog.js"),
  blogImage: await import("./blogImage.js"),
  news: await import("./news.js"),
  newsImage: await import("./newsImage.js"),
  gallery: await import("./gallery.js"),
  usersActivity: await import("./usersActivity.js"),
  contactPurpose: await import("./contactPurpose.js"),
  country: await import("./country.js"),
  sitePage: await import("./sitePage.js"),
  partner: await import("./partner.js"),
  team: await import("./team.js"),
  credentialCategory: await import("./credentialCategory.js"),
  credential: await import("./credential.js"),
  notification: await import("./notification.js"),
  contentModificationRequest: await import("./contentModificationRequest.js"),
  tempTender: await import("./tempTender.js"),
  tempTeam: await import("./tempTeam.js"),
  tempSiteSetting: await import("./tempSiteSetting.js"),
  tempSitePage: await import("./tempSitePage.js"),
  tempService: await import("./tempService.js"),
  tempClient: await import("./tempClient.js"),
  tempCertificate: await import("./tempCertificate.js"),
  tempAward: await import("./tempAward.js"),
  tempGallery: await import("./tempGallery.js"),
  tempContactUs: await import("./tempContactUs.js"),
  tempNews: await import("./tempNews.js"),
  tempBlog: await import("./tempBlog.js"),
  tempJob: await import("./tempJob.js"),
  tempJobApplicant: await import("./tempJobApplicant.js"),
  tempCredential: await import("./tempCredential.js"),
  tempCredentialCategory: await import("./tempCredentialCategory.js"),
};
const db = {};
if (allModel && Object.keys(allModel) && Object.keys(allModel).length > 0) {
  for (const eachModel of Object.keys(allModel)) {
    db[eachModel] = allModel[eachModel].default(sequelize, Sequelize.DataTypes);
  }
}

// const db = {
//   emailTemplate: emailTemplate.default(sequelize, Sequelize.DataTypes),
//   user: user.default(sequelize, Sequelize.DataTypes),
//   siteSetting: siteSetting.default(sequelize, Sequelize.DataTypes),
//   userRole: userRole.default(sequelize, Sequelize.DataTypes),
//   role: role.default(sequelize, Sequelize.DataTypes),
//   cmsPage: cmsPage.default(sequelize, Sequelize.DataTypes),
//   contactUs: contactUs.default(sequelize, Sequelize.DataTypes),
//   menu: menu.default(sequelize, Sequelize.DataTypes),
//   service: service.default(sequelize, Sequelize.DataTypes),
//   certificate: certificate.default(sequelize, Sequelize.DataTypes),
//   permission: permission.default(sequelize, Sequelize.DataTypes),
//   rolePermission: rolePermission.default(sequelize, Sequelize.DataTypes),
//   faqCategory: faqCategory.default(sequelize, Sequelize.DataTypes),
//   faq: faq.default(sequelize, Sequelize.DataTypes),
//   award: award.default(sequelize, Sequelize.DataTypes),
//   awardImage: awardImage.default(sequelize, Sequelize.DataTypes),
// };

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;
export default db;
