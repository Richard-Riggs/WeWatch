Sentry.init do |config|
  config.dsn = ENV["SENTRY_DSN"]
  config.release = ENV["KAMAL_VERSION"]
  config.breadcrumbs_logger = [ :active_support_logger, :http_logger ]
  config.traces_sample_rate = Rails.env.production? ? 0.1 : 1.0
end
