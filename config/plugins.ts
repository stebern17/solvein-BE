import type { Core } from "@strapi/strapi";

const config = ({
  env,
}: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  email: {
    config: {
      provider: "@3xweb/strapi-provider-email-resend",
      providerOptions: { apiKey: env("RESEND_API_KEY") },
      settings: { defaultFrom: env("EMAIL_FROM") },
    },
  },
});

export default config;
