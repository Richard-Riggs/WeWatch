require "test_helper"

# CSRF protection is off in the test environment, so these tests turn it on.
class Api::CsrfProtectionTest < ActionDispatch::IntegrationTest
  setup do
    @user = users(:one)
    ApplicationController.allow_forgery_protection = true
  end

  teardown { ApplicationController.allow_forgery_protection = false }

  test "sets the CSRF cookie even when the request is unauthorized" do
    get api_session_path, as: :json

    assert_response :unauthorized
    assert cookies["CSRF-TOKEN"].present?
  end

  test "rejects an unsafe request without a token" do
    post api_session_path, params: { email_address: @user.email_address, password: "password" }, as: :json

    assert_response :forbidden
  end

  test "accepts an unsafe request with the token from the cookie" do
    get api_session_path, as: :json

    post api_session_path, params: { email_address: @user.email_address, password: "password" },
      headers: { "X-CSRF-Token" => csrf_token_from_cookie }, as: :json

    assert_response :created
  end

  test "rejects a valid token from another origin" do
    get api_session_path, as: :json

    post api_session_path, params: { email_address: @user.email_address, password: "password" },
      headers: { "X-CSRF-Token" => csrf_token_from_cookie, "Origin" => "https://evil.example" }, as: :json

    assert_response :forbidden
  end

  private
    def csrf_token_from_cookie
      CGI.unescape(cookies["CSRF-TOKEN"])
    end
end
