require "test_helper"

class Api::StatusControllerTest < ActionDispatch::IntegrationTest
  test "should get show" do
    get api_status_path
    assert_response :success
  end
end
