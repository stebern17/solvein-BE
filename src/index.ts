import { env } from "process";
export default {
  register({ strapi }) {
    strapi.documents.use(async (context, next) => {
      const result = await next();

      // DEBUG: cek semua aktivitas Document Service
      strapi.log.info(
        `[DEBUG] UID: ${context.uid} | ACTION: ${context.action}`
      );

      if (
  context.uid === "api::submited-form.submited-form" &&
  context.action === "create"
) {
        strapi.log.info("[DEBUG] Submitted Form detected!");

        try {
          await strapi.plugin("email").service("email").send({
            to: env.EMAIL_TO,
            subject: "New Form Submission - Solvein",
            text: `
NEW FORM SUBMISSION - SOLVEIN

Name: ${result.Name || "-"}
Email: ${result.Email || "-"}
Subject: ${result.Subject || "-"}
Message: ${result.Message || "-"}
WhatsApp Number: ${result.WhatsappNumber || "-"}

Document ID: ${result.documentId}
            `,
          });

          strapi.log.info(
            "[SUCCESS] Submission notification email sent!"
          );
        } catch (error) {
          strapi.log.error(
            `[EMAIL ERROR] ${error.message}`
          );
        }
      }

      return result;
    });
  },

  bootstrap() {},
};
