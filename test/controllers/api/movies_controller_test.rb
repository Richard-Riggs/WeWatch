require "test_helper"

class Api::MoviesControllerTest < ActionDispatch::IntegrationTest
  test "show returns a movie's details" do
    stub_tmdb_movie(329865)

    get api_movie_path(329865), as: :json

    assert_response :success
    movie = response.parsed_body["movie"]
    assert_equal("Arrival", movie["title"])
    assert_equal([ "Drama", "Science Fiction" ], movie["genres"].pluck("name"))
  end

  test "show returns 404 when TMDb has no such movie" do
    stub_request(:get, "https://api.themoviedb.org/3/movie/1").to_return(status: 404)

    get api_movie_path(1), as: :json

    assert_response :not_found
  end
end
