module.exports = ({ env }) => ({
  // ...
  sentry: {
    enabled: env("NODE_ENV") === "production" && !!env("SENTRY_DSN"),
    config: {
      // Only set `dsn` property in production
      dsn: env("NODE_ENV") === "production" ? env("SENTRY_DSN") : null,
      sendMetadata: true,
    },
  },
  seo: {
    enabled: true,
  },
  // ...
});
