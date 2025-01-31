const TABLES = {
  SITE_SETTING: "site_settings",
  USER_TABLE: "users",
  USER_ROLE_TABLE: "user_role",
  ROLE_TABLE: "roles",
  CMS_PAGE_TABLE: "custom_pages",
  CONTACT_US_TABLE: "contact_us",
  EMAIL_TEMPLATE_TABLE: "mail_templates",
  MENU_TABLE: "menu_items",
  SERVICE_TABLE: "services",
  CERTIFICATE_TABLE: "certificates",
  PERMISSION_TABLE: "permissions",
  ROLE_PERMISSION_TABLE: "role_permissions",
  FAQ_CATEGORY_TABLE: "faq_categories",
  FAQ_TABLE: "faqs",
  AWARD_TABLE: "awards",
  AWARD_IMAGE_TABLE: "award_images",
  CLIENT_TABLE: "clients",
  JOB_TABLE: "jobs",
  JOB_APPLICANT_TABLE: "job_applicants",
  TENDER_TABLE: "tenders",
  TENDER_CATEGORY_TABLE: "tender_categories",
  BLOG_TABLE: "blogs",
  BLOG_IMAGE_TABLE: "blog_images",
  NEWS_TABLE: "news",
  NEWS_IMAGE_TABLE: "news_images",
  GALLERY_TABLE: "galleries",
  USERS_ACTIVITY_TABLE:"users_activity",
  CONTACT_PURPOSE_TABLE:"contact_purposes",
  COUNTRY_TABLE:"countries"
};

const consoleColors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  dim: "\x1b[2m",
  underscore: "\x1b[4m",
  blink: "\x1b[5m",
  reverse: "\x1b[7m",
  hidden: "\x1b[8m",

  fg: {
    black: "\x1b[30m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
    crimson: "\x1b[38m", // Scarlet
  },
  bg: {
    black: "\x1b[40m",
    red: "\x1b[41m",
    green: "\x1b[42m",
    yellow: "\x1b[43m",
    blue: "\x1b[44m",
    magenta: "\x1b[45m",
    cyan: "\x1b[46m",
    white: "\x1b[47m",
    crimson: "\x1b[48m",
  },
};

const PAGINATION_LIMIT = 10;

const MAIL_TEMPLATE = {
  SUPPORT_MAIL: "internal@tailorcontents.com",
  ADDRESS: "Lorem Ipsum is simply dummy text of the printing",
  TEL: "02-123-4567",
  FAX: "02-123-4567",
  TAHNKS_FROM: "AirIndia Help",
};
const UPLOADS_PATH = {
  ROOT_PATH:"public",
  UPLOAD_PATH:"public/uploads",
  AWARD:"public/uploads/awards",
  AWARD_IMAGE:"public/uploads/awards/images",
  SERVICE:"public/uploads/service",
  SERVICE_IAMGE:"public/uploads/service/images",
  HOME:"public/uploads/home",
  HOME_IAMGE:"public/uploads/home/images",
  HOME_VIDEO:"public/uploads/home/video",
  NEWS:"public/uploads/news",
  NEWS_IAMGE:"public/uploads/news/images",
  CLIENT:"public/uploads/client",
  CLIENT_IAMGE:"public/uploads/client/images",
  CAREER:"public/uploads/career",
  CAREER_IAMGE:"public/uploads/career/images",
  GALLERY:"public/uploads/gallery",
  GALLERY_IAMGE:"public/uploads/gallery/images",
  GALLERY_VIDEO:"public/uploads/gallery/video",
  USER_IMAGE:"public/uploads/user",
  USER_PROFILE_IMAGE:"public/uploads/user/profile_image"
};
export {
  PAGINATION_LIMIT,
  TABLES,
  consoleColors,
  MAIL_TEMPLATE,
  UPLOADS_PATH
};
