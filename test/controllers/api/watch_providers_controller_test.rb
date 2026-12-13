require "test_helper"

class Api::WatchProvidersControllerTest < ActionDispatch::IntegrationTest
  test "index returns our services in our order, with our names and TMDB's logos" do
    providers = [
      { provider_id: 99, provider_name: "Shudder", logo_path: "/shudder.jpg" },
      { provider_id: 192, provider_name: "YouTube", logo_path: "/youtube.jpg" },
      { provider_id: 350, provider_name: "Apple TV", logo_path: "/apple.jpg" },
      { provider_id: 8, provider_name: "Netflix", logo_path: "/netflix.jpg" }
    ]
    stub_request(:get, "https://api.themoviedb.org/3/watch/providers/movie")
      .with(query: { watch_region: "US" })
      .to_return(body: { results: providers }.to_json, headers: { "Content-Type" => "application/json" })

    get api_watch_providers_path, as: :json

    assert_response :success
    assert_equal(
      [
        { "id" => 8, "name" => "Netflix", "logo_path" => "/netflix.jpg" },
        { "id" => 350, "name" => "Apple TV+", "logo_path" => "/apple.jpg" },
        { "id" => 99, "name" => "Shudder", "logo_path" => "/shudder.jpg" }
      ],
      response.parsed_body["watch_providers"]
    )
  end
end
