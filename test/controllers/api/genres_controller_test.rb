require "test_helper"

class Api::GenresControllerTest < ActionDispatch::IntegrationTest
  test "index leaves out TV Movie" do
    genres = [ { id: 28, name: "Action" }, { id: 10770, name: "TV Movie" }, { id: 35, name: "Comedy" } ]
    stub_request(:get, "https://api.themoviedb.org/3/genre/movie/list")
      .to_return(body: { genres: genres }.to_json, headers: { "Content-Type" => "application/json" })

    get api_genres_path, as: :json

    assert_response :success
    assert_equal([ "Action", "Comedy" ], response.parsed_body["genres"].pluck("name"))
  end
end
