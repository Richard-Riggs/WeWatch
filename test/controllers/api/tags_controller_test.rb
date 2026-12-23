require "test_helper"

class Api::TagsControllerTest < ActionDispatch::IntegrationTest
  test "index returns every tag without its keywords" do
    get api_tags_path, as: :json

    assert_response :success
    tags = response.parsed_body["tags"]
    assert_equal(Tmdb::Tags::ALL.size, tags.size)
    assert_includes(tags, { "slug" => "heists", "label" => "Heists", "group" => "Story" })
  end
end
