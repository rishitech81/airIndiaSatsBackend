import model from "../../models/index.js";
import { Op } from "sequelize";

/*
 * findContentApprovalSection
 * check the user permission by user role id & permission
 * return boolean
 */
export const findContentApprovalSection = async (userId, roleId) => {
  let returnStr = [];
  let condition = {
    status: "active",
    action: "status_change",
    group_name: { [Op.notIn]: ["activity_log", "content_approval", "dashboard", "user"] },
  };

  const getPermission = await model.rolePermission.findAll({
    attributes: ["id"],
    raw: true,
    include: [
      {
        model: model.permission,
        attributes: ["group_name", "sub_group_name"],
        where: condition,
        required: true,
      },
      {
        model: model.userRole,
        attributes: [],
        where: { status: "active", role_id: roleId, user_id: userId },
        required: true,
      },
    ],
    where: { status: "active" },
    //logging: console.log,
  });
  console.log(getPermission);
  if (getPermission && getPermission != null && getPermission != "undefined") {
    //returnStr = getPermission;
    let groupName = [];
    let subGroupName = [];
    for (const eachRow of getPermission) {
      if (eachRow) {
        if (
          eachRow["permission.group_name"] &&
          !groupName.includes(eachRow["permission.group_name"])
        ) {
          groupName.push(eachRow["permission.group_name"]);
        }
        if (
          eachRow["permission.sub_group_name"] &&
          !subGroupName.includes(eachRow["permission.sub_group_name"])
        ) {
          subGroupName.push(eachRow["permission.sub_group_name"]);
        }
      }
    }
    // blogs: "Success Story",
    // certificates: "Certificate",
    // clients: "Client",
    // contact_purposes: "Contact Purposes",
    // contact_us: "Inquiry",
    // credentials: "Credentials",
    // credential_categories: "Credential Category",
    // custom_pages: "Custom Pages",
    // faqs: "FAQs",
    // faq_categories: "Faq Category",
    // galleries: "Gallery",
    // news: "News & Event",
    // services: "Services",
    // site_pages: "Site Pages",
    // site_settings: "Site Settings",
    // teams: "Teams",
    // tenders: "Tenders",
    const changeGKey = {
      award: "awards",
      career: "jobs",
      clientele: "clients",
      credential: "credentials",
      enquiry: "contact_us",
      gallery: "galleries",
      success_story: "blogs",
      news_event: "news",
      service: "services",
      tender: "tenders",
      team: "teams",
      contact_purpose: "contact_purposes",
      faq: "faqs",
      static_page: "custom_pages",
      site_setting: "site_settings",
      setting: "site_settings",
      pages: "page_content",
    };
    groupName = groupName.map((row) => {
      return !changeGKey[row] ? row : changeGKey[row];
    });
    subGroupName = subGroupName.map((row) => {
      return !changeGKey[row] ? row : changeGKey[row];
    });
    if (groupName.includes("jobs")) {
      groupName.push("job_applicants");
    }
    if (groupName.includes("faqs")) {
      groupName.push("faq_categories");
    }
    if (groupName.includes("custom_pages")) {
      groupName.push("pages");
    }
    if (groupName.includes("page_content")) {
      groupName.push("home_page");
    }
    if (groupName.includes("site_settings")) {
      groupName.push("site_info");
    }
    if (groupName.includes("credentials")) {
      groupName.push("certificates");
      groupName.push("credential_categories");
    }
    // 'award',         'career',

    // 'clientele',     'credential',
    // 'enquiry',       'gallery',
    // 'news_event',    'pages',
    // 'service',       'setting',
    // 'success_story', 'team',
    // 'tender'
    returnStr = { group_name: groupName, sub_group_name: subGroupName };
  }
  console.log(returnStr);
  return returnStr;
};
