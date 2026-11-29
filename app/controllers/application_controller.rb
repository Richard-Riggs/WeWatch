class ApplicationController < ActionController::API
  include CsrfProtection
  include Authentication

  private
    def render_too_many_requests
      render json: { error: "Too many requests. Try again later." }, status: :too_many_requests
    end
end
