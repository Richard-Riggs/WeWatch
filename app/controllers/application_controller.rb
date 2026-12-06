class ApplicationController < ActionController::API
  include CsrfProtection
  include Authentication
  include Pundit::Authorization

  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found
  rescue_from Pundit::NotAuthorizedError, with: :render_forbidden

  private
    def pundit_user
      Current.user
    end

    def render_not_found
      render json: { error: "Not found." }, status: :not_found
    end

    def render_forbidden
      render json: { error: "You don't have permission to do that." }, status: :forbidden
    end

    def render_too_many_requests
      render json: { error: "Too many requests. Try again later." }, status: :too_many_requests
    end
end
