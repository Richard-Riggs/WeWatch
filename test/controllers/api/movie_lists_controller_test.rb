require "test_helper"

class Api::MovieListsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @list = movie_lists(:one)
    sign_in_as(users(:one))
  end

  test "requires sign-in" do
    sign_out

    get api_movie_lists_path, as: :json

    assert_response :unauthorized
  end

  test "index returns only the user's lists with counts and posters" do
    MovieList.create!(user: users(:two), name: "Not yours")

    get api_movie_lists_path, as: :json

    assert_response :success
    lists = response.parsed_body["movie_lists"]
    assert_equal([ "Friday night" ], lists.pluck("name"))
    assert_equal(1, lists.first["movie_count"])
    assert_equal([ movies(:dune).tmdb_id ], lists.first["movie_ids"])
    assert_equal([ movies(:dune).poster_path ], lists.first["poster_paths"])
  end

  test "index returns every poster path in order, with nil for missing posters" do
    added = 5.times.map do |i|
      Movie.create!(tmdb_id: 1000 + i, details: { title: "Movie #{i}", poster_path: i == 2 ? nil : "/poster#{i}.jpg" })
    end
    added.each_with_index do |movie, i|
      @list.movie_list_items.create!(movie:, created_at: (i + 1).minutes.from_now)
    end

    get api_movie_lists_path, as: :json

    poster_paths = response.parsed_body["movie_lists"].first["poster_paths"]
    expected = [ movies(:dune).poster_path, "/poster0.jpg", "/poster1.jpg", nil, "/poster3.jpg", "/poster4.jpg" ]
    assert_equal(expected, poster_paths)
  end

  test "index returns when a movie was last added to the list" do
    movie_list_items(:one).update!(created_at: 2.days.ago)
    arrival = Movie.create!(tmdb_id: 329865, details: { title: "Arrival" })
    newest = @list.movie_list_items.create!(movie: arrival)

    get api_movie_lists_path, as: :json

    list = response.parsed_body["movie_lists"].first
    assert_equal(newest.created_at.as_json, list["last_added_at"])
  end

  test "show returns the list with its movies" do
    get api_movie_list_path(@list), as: :json

    assert_response :success
    items = response.parsed_body.dig("movie_list", "items")
    assert_equal(movies(:dune).tmdb_id, items.first.dig("movie", "id"))
    assert_equal("Dune", items.first.dig("movie", "title"))
  end

  test "another user's list is not found" do
    sign_in_as(users(:two))

    get api_movie_list_path(@list), as: :json

    assert_response :not_found
  end

  test "create makes a list for the signed-in user" do
    assert_difference("users(:one).movie_lists.count", 1) do
      post api_movie_lists_path, params: { name: "Date night" }, as: :json
    end

    assert_response :created
    assert_equal("Date night", response.parsed_body.dig("movie_list", "name"))
    assert_equal([], response.parsed_body.dig("movie_list", "movie_ids"))
    assert_nil(response.parsed_body.dig("movie_list", "last_added_at"))
  end

  test "create with a blank name returns field errors" do
    assert_no_difference("MovieList.count") do
      post api_movie_lists_path, params: { name: " " }, as: :json
    end

    assert_response :unprocessable_content
    assert_includes(response.parsed_body.dig("errors", "name"), "Name can't be blank")
  end

  test "update renames the list" do
    patch api_movie_list_path(@list), params: { name: "Saturday night" }, as: :json

    assert_response :success
    assert_equal("Saturday night", @list.reload.name)
  end

  test "update can't rename another user's list" do
    sign_in_as(users(:two))

    patch api_movie_list_path(@list), params: { name: "Mine now" }, as: :json

    assert_response :not_found
    assert_equal("Friday night", @list.reload.name)
  end

  test "destroy deletes the list" do
    assert_difference("MovieList.count", -1) do
      delete api_movie_list_path(@list), as: :json
    end

    assert_response :no_content
  end
end
