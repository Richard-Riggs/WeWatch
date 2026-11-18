require "test_helper"

class Api::SessionsControllerTest < ActionDispatch::IntegrationTest
  setup { @user = users(:one) }

  test "show returns the signed-in user" do
    sign_in_as @user

    get api_session_path, as: :json

    assert_response :ok
    assert_equal @user.email_address, response.parsed_body.dig("user", "email_address")
  end

  test "show without a session is unauthorized" do
    get api_session_path, as: :json

    assert_response :unauthorized
  end

  test "create with valid credentials starts a session" do
    assert_difference "Session.count", 1 do
      post api_session_path, params: { email_address: @user.email_address, password: "password" }, as: :json
    end

    assert_response :created
    assert cookies[:session_id].present?
    assert_equal @user.id, response.parsed_body.dig("user", "id")
  end

  test "create with invalid credentials is unauthorized" do
    assert_no_difference "Session.count" do
      post api_session_path, params: { email_address: @user.email_address, password: "wrong" }, as: :json
    end

    assert_response :unauthorized
    assert_nil cookies[:session_id]
  end

  test "destroy ends the session" do
    sign_in_as @user

    assert_difference "Session.count", -1 do
      delete api_session_path, as: :json
    end

    assert_response :no_content
    assert_empty cookies[:session_id]
  end
end
