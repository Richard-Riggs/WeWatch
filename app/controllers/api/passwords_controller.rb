class Api::PasswordsController < ApplicationController
  allow_unauthenticated_access
  before_action :set_user_by_token, only: :update
  rate_limit to: 10, within: 3.minutes, only: :create, with: -> { render_too_many_requests }

  # Same response whether or not the account exists, so this can't be used
  # to find out which email addresses are registered.
  def create
    if (user = User.find_by(email_address: params[:email_address]))
      PasswordsMailer.reset(user).deliver_later
    end

    head :accepted
  end

  def update
    @user.assign_attributes(params.permit(:password, :password_confirmation))

    if @user.save(context: :password_reset)
      @user.sessions.destroy_all
      head :no_content
    else
      render json: { errors: @user.errors.to_hash(true) }, status: :unprocessable_content
    end
  end

  private
    def set_user_by_token
      @user = User.find_by_password_reset_token!(params[:token])
    rescue ActiveSupport::MessageVerifier::InvalidSignature
      render json: { error: "Password reset link is invalid or has expired." }, status: :not_found
    end
end
