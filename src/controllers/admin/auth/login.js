import bcrypt from "bcrypt";
import { emailService, userService } from "../../../services/index.js";
import { StatusError } from "../../../config/index.js";
import models from "../../../models/index.js";
import { generalHelper, customDateTimeHelper } from "../../../helpers/index.js";
import { MAIL_TEMPLATE } from "../../../utils/constants.js";

/**
 * User login
 * @param req
 * @param res
 * @param next
 */
export const login = async (req, res, next) => {
  try {
    const reqBody = req.body;
    // get user details by email
    const email = reqBody.email;

    const userDetails = await userService.getByEmail(email);
    if (!userDetails) throw StatusError.badRequest({ email: res.__("email does not exists") });

    // comparing the password:
    const isSame = await bcrypt.compare(reqBody.password, userDetails.password);
    if (!isSame) throw StatusError.badRequest({ password: res.__("Password does not match") });
    //const verificationCode = await generalHelper.generateRandomAlphanumeric(8);
    const verificationCode = 123456;
    const userFirstName = userDetails.first_name;
    //inserting verification code
    const result = await models.user.update(
      {
        reset_password_code: verificationCode,
        reset_password_code_exp: await customDateTimeHelper.getDateFromCurrentDate(
          "add",
          600,
          "second",
          null,
          "YYYY-MM-DD HH:mm:ss",
        ),
        updated_by: userDetails.id,
        updated_at: await customDateTimeHelper.getCurrentDateTime(),
      },
      { where: { id: userDetails.id } },
    );
    //email send
    if (result && result.length > 0) {
      await emailService.sendEmail(email, "login_otp", "", "", {
        firstName: userFirstName,
        resetCode: verificationCode,
        supportMail: MAIL_TEMPLATE.SUPPORT_MAIL,
        thanksFrom: MAIL_TEMPLATE.TAHNKS_FROM,
        address: MAIL_TEMPLATE.ADDRESS,
        telNo: MAIL_TEMPLATE.TEL,
        faxNo: MAIL_TEMPLATE.FAX,
      });
      res.ok({
        message: res.__("success"),
      });
    } else {
      throw StatusError.badRequest({ email: res.__("SomeThingWentWrong") });
    }
  } catch (error) {
    next(error);
  }
};
