export const permissionDisplayNameList = (key = null) => {
  const listArr = {
    dashboard: "Dashboard",
    pages: "Pages",
    service: "Services",
    award: "Awards",
    news_event: "News & Events",
    clientele: "Clientele",
    career: "Career",
    tender: "Tender",
    gallery: "Gallery",
    success_story: "Success Story",
    enquiry: "Enquiry",
    team: "Teams",
    user: "Users",
    setting: "Setting",
    content_approval: "Content Approvals",
    activity_log: "Activity Logs",
    home: "Home",
    about_us: "About Us",
    more_about_us: "Why ANCTPL?",
    faq: "FAQs",
    contact_us: "Contact Us",
    role_permission: "Role Permission",
    site_setting: "Site Settings",
    contact_purpose: "Contact Purpose",
    static_page: "Static Page",
    credential: "Credentials",
  };

  if (key) {
    let retStr = "";
    if (listArr[key]) {
      retStr = listArr[key];
    }
    return retStr;
  } else {
    return listArr;
  }
};
