require "test_helper"

class MovieListTest < ActiveSupport::TestCase
  test "requires a name" do
    list = MovieList.new(user: users(:one), name: "   ")
    assert_not list.valid?
    assert list.errors.of_kind?(:name, :blank)
  end

  test "squishes whitespace in the name" do
    list = MovieList.new(name: "  Friday   night ")
    assert_equal("Friday night", list.name)
  end

  test "lists movies in the order they were added" do
    list = movie_lists(:one)
    arrival = Movie.create!(tmdb_id: 329865, details: { title: "Arrival" })
    list.movie_list_items.create!(movie: arrival)

    assert_equal([ "Dune", "Arrival" ], list.movies.reload.map(&:title))
  end

  test "destroying a list removes its items but keeps the movies" do
    assert_difference("MovieListItem.count", -1) do
      assert_no_difference("Movie.count") { movie_lists(:one).destroy }
    end
  end
end
