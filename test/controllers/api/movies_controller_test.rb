require "test_helper"

class Api::MoviesControllerTest < ActionDispatch::IntegrationTest
  test "show returns a movie's details" do
    stub_tmdb_movie_details(329865)

    get api_movie_path(329865), as: :json

    assert_response :success
    movie = response.parsed_body["movie"]
    assert_equal("Arrival", movie["title"])
    assert_equal([ "Drama", "Science Fiction" ], movie["genres"].pluck("name"))
    assert_equal("PG-13", movie["certification"])
    assert_equal("Denis Villeneuve", movie["director"])
    assert_equal([ "Amy Adams", "Jeremy Renner", "Forest Whitaker" ], movie["cast"].pluck("name"))
    assert_equal([ { "id" => 2303, "name" => "Paramount+", "logo_path" => "/4N4BMd0Mm0kHAmF7RZgL5lW3cwc.png" } ], movie["streaming_providers"])
  end

  test "show returns nulls and empty lists for a movie without credits or providers" do
    body = {
      id: 1, title: "Untitled", overview: "", tagline: "", poster_path: nil, backdrop_path: nil,
      release_date: "", runtime: 0, vote_average: 0.0, genres: [],
      credits: { cast: [], crew: [] }, release_dates: { results: [] }, "watch/providers": { results: {} }
    }
    stub_request(:get, "https://api.themoviedb.org/3/movie/1").with(query: hash_including({}))
      .to_return(body: body.to_json, headers: { "Content-Type" => "application/json" })

    get api_movie_path(1), as: :json

    assert_response :success
    movie = response.parsed_body["movie"]
    assert_nil(movie["certification"])
    assert_nil(movie["director"])
    assert_empty(movie["cast"])
    assert_empty(movie["streaming_providers"])
  end

  test "show returns 404 when TMDb has no such movie" do
    stub_request(:get, "https://api.themoviedb.org/3/movie/1").with(query: hash_including({})).to_return(status: 404)

    get api_movie_path(1), as: :json

    assert_response :not_found
  end
end
