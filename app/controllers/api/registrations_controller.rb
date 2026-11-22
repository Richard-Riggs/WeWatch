class Api::RegistrationsController < ApplicationController
  allow_unauthenticated_access
  rate_limit to: 10, within: 3.minutes, only: :create, with: -> { render_too_many_requests }

  def create
    @user = User.new(params.permit(:email_address, :password, :password_confirmation))

    if @user.save
      start_new_session_for @user
      render status: :created
    else
      render json: { errors: @user.errors.to_hash(true) }, status: :unprocessable_content
    end
  end
end
