require "test_helper"

class Api::PasswordsControllerTest < ActionDispatch::IntegrationTest
  setup { @user = users(:one) }

  test "create emails reset instructions" do
    post api_passwords_path, params: { email_address: @user.email_address }, as: :json

    assert_response :accepted
    assert_enqueued_email_with PasswordsMailer, :reset, args: [ @user ]
  end

  test "create for an unknown address responds the same but sends nothing" do
    post api_passwords_path, params: { email_address: "missing-user@example.com" }, as: :json

    assert_response :accepted
    assert_enqueued_emails 0
  end

  test "update sets the new password and ends all sessions" do
    sign_in_as @user

    assert_changes -> { @user.reload.password_digest } do
      put api_password_path(@user.password_reset_token),
        params: { password: "new password", password_confirmation: "new password" }, as: :json
    end

    assert_response :no_content
    assert_empty @user.sessions
  end

  test "update with non-matching passwords returns field errors" do
    assert_no_changes -> { @user.reload.password_digest } do
      put api_password_path(@user.password_reset_token),
        params: { password: "new password", password_confirmation: "different" }, as: :json
    end

    assert_response :unprocessable_content
    assert_includes response.parsed_body.dig("errors", "password_confirmation"), "Password confirmation doesn't match Password"
  end

  test "update with a blank password is rejected" do
    assert_no_changes -> { @user.reload.password_digest } do
      put api_password_path(@user.password_reset_token), params: { password: "" }, as: :json
    end

    assert_response :unprocessable_content
  end

  test "update with an invalid token is not found" do
    put api_password_path("invalid token"), params: { password: "new password" }, as: :json

    assert_response :not_found
  end
end
