require "test_helper"

class Api::DiscoverPresetsControllerTest < ActionDispatch::IntegrationTest
  test "index returns each preset's title and filters" do
    get api_discover_presets_path, as: :json

    assert_response :success
    assert_equal(
      [
        { "title" => "Popular right now", "filters" => {} },
        { "title" => "New on Netflix", "filters" => { "provider_ids" => [ 8 ], "sort" => "release_date" } }
      ],
      response.parsed_body["discover_presets"].first(2)
    )
  end

  test "index changes day at midnight Eastern" do
    travel_to Time.utc(2026, 12, 1, 4, 59) do
      assert_not_includes(preset_titles, "Christmas movies")
    end

    travel_to Time.utc(2026, 12, 1, 5, 0) do
      assert_includes(preset_titles, "Christmas movies")
    end
  end

  private
    def preset_titles
      get api_discover_presets_path, as: :json
      response.parsed_body["discover_presets"].pluck("title")
    end
end
