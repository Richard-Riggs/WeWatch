require "test_helper"

class Api::RegistrationsControllerTest < ActionDispatch::IntegrationTest
  test "create makes a user and signs them in" do
    assert_difference [ "User.count", "Session.count" ], 1 do
      post api_registration_path, params: { email_address: "New@Example.com", password: "long enough" }, as: :json
    end

    assert_response :created
    assert cookies[:session_id].present?
    assert_equal "new@example.com", response.parsed_body.dig("user", "email_address")
  end

  test "create with invalid details returns field errors" do
    assert_no_difference "User.count" do
      post api_registration_path, params: { email_address: users(:one).email_address, password: "short" }, as: :json
    end

    assert_response :unprocessable_content
    errors = response.parsed_body["errors"]
    assert_includes errors["email_address"], "Email address has already been taken"
    assert_includes errors["password"], "Password is too short (minimum is 8 characters)"
  end
end
