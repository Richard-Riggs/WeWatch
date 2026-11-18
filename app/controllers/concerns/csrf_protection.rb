# Rails' standard CSRF protection, adapted for an API-only app with a browser SPA.
#
# Every response sets a JavaScript-readable CSRF-TOKEN cookie. The SPA copies it
# into an X-CSRF-Token header on POST, PATCH, PUT and DELETE requests, which
# protect_from_forgery checks against the token in Rails' session.
module CsrfProtection
  extend ActiveSupport::Concern

  included do
    include AbstractController::Helpers # RequestForgeryProtection calls helper_method
    include ActionController::RequestForgeryProtection

    # API controllers ignore the config.action_controller CSRF settings
    # (e.g. test.rb turns protection off), so apply them here.
    self.allow_forgery_protection = Rails.configuration.action_controller.allow_forgery_protection != false
    self.forgery_protection_origin_check = true

    protect_from_forgery with: :exception
    prepend_before_action :set_csrf_cookie

    rescue_from ActionController::InvalidAuthenticityToken do
      render json: { error: "Invalid CSRF token." }, status: :forbidden
    end
  end

  private
    def set_csrf_cookie
      cookies["CSRF-TOKEN"] = { value: form_authenticity_token, same_site: :lax, secure: Rails.env.production? }
    end
end
