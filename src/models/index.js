import Sequelize from "sequelize";
import { sequelize } from "../config/index.js";
import * as emailTemplate from "./emailTemplate.js";
import * as user from "./user.js";
import * as siteSetting from "./siteSetting.js";
import * as userRole from "./userRole.js";
import * as role from "./role.js";
import * as cmsPage from "./cmsPage.js";
import * as contactUs from "./contactUs.js";
import * as menu from "./menu.js";
import * as service from "./service.js";
import * as certificate from "./certificate.js";
import * as permission from "./permission.js";
import * as rolePermission from "./rolePermission.js";

const db = {
  emailTemplate: emailTemplate.default(sequelize, Sequelize.DataTypes),
  user: user.default(sequelize, Sequelize.DataTypes),
  siteSetting: siteSetting.default(sequelize, Sequelize.DataTypes),
  userRole: userRole.default(sequelize, Sequelize.DataTypes),
  role: role.default(sequelize, Sequelize.DataTypes),
  cmsPage: cmsPage.default(sequelize, Sequelize.DataTypes),
  contactUs: contactUs.default(sequelize, Sequelize.DataTypes),
  menu: menu.default(sequelize, Sequelize.DataTypes),
  service: service.default(sequelize, Sequelize.DataTypes),
  certificate: certificate.default(sequelize, Sequelize.DataTypes),
  permission: permission.default(sequelize, Sequelize.DataTypes),
  rolePermission: rolePermission.default(sequelize, Sequelize.DataTypes),
};

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;
export default db;
