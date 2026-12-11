require "test_helper"

class Api::MovieListItemsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @list = movie_lists(:one)
    sign_in_as(users(:one))
  end

  test "create imports the movie and adds it to the list" do
    stub_tmdb_movie(329865)

    assert_difference([ "Movie.count", "@list.movie_list_items.count" ], 1) do
      post api_movie_list_items_path(@list), params: { tmdb_id: 329865 }, as: :json
    end

    assert_response :created
    assert_equal("Arrival", response.parsed_body.dig("item", "movie", "title"))
  end

  test "create rejects a movie already on the list" do
    assert_no_difference("MovieListItem.count") do
      post api_movie_list_items_path(@list), params: { tmdb_id: movies(:dune).tmdb_id }, as: :json
    end

    assert_response :unprocessable_content
    assert_includes(response.parsed_body.dig("errors", "movie_id"), "Movie is already on this list")
  end

  test "create rejects a movie once the list is full" do
    (MovieList::MAX_MOVIES - 1).times do |i|
      @list.movie_list_items.create!(movie: Movie.create!(tmdb_id: i + 1, details: { title: "Movie #{i}" }))
    end
    stub_tmdb_movie(329865)

    post api_movie_list_items_path(@list), params: { tmdb_id: 329865 }, as: :json

    assert_response :unprocessable_content
    assert_includes(response.parsed_body.dig("errors", "base"), "A list can hold at most 20 movies.")
  end

  test "create returns 404 when TMDb has no such movie" do
    stub_request(:get, "https://api.themoviedb.org/3/movie/1").to_return(status: 404)

    post api_movie_list_items_path(@list), params: { tmdb_id: 1 }, as: :json

    assert_response :not_found
  end

  test "create rejects a tmdb_id that isn't a number" do
    post api_movie_list_items_path(@list), params: { tmdb_id: "abc" }, as: :json

    assert_response :bad_request
  end

  test "can't add to another user's list" do
    sign_in_as(users(:two))

    assert_no_difference("MovieListItem.count") do
      post api_movie_list_items_path(@list), params: { tmdb_id: 329865 }, as: :json
    end

    assert_response :not_found
  end

  test "destroy removes the movie from the list" do
    assert_difference("@list.movie_list_items.count", -1) do
      delete api_movie_list_item_path(@list, movies(:dune).tmdb_id), as: :json
    end

    assert_response :no_content
  end

  test "destroy succeeds when the movie isn't on the list" do
    assert_no_difference("MovieListItem.count") do
      delete api_movie_list_item_path(@list, 329865), as: :json
    end

    assert_response :no_content
  end

  test "destroy leaves the movie on the user's other lists" do
    other_list = users(:one).movie_lists.create!(name: "Rewatch")
    other_list.movie_list_items.create!(movie: movies(:dune))

    assert_no_difference("other_list.movie_list_items.count") do
      delete api_movie_list_item_path(@list, movies(:dune).tmdb_id), as: :json
    end

    assert_not(@list.movie_list_items.exists?)
  end

  test "can't remove from another user's list" do
    sign_in_as(users(:two))

    assert_no_difference("MovieListItem.count") do
      delete api_movie_list_item_path(@list, movies(:dune).tmdb_id), as: :json
    end

    assert_response :not_found
  end
end
