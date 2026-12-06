require "test_helper"

class MovieListItemTest < ActiveSupport::TestCase
  test "rejects a movie already on the list" do
    item = MovieListItem.new(movie_list: movie_lists(:one), movie: movies(:dune))
    assert_not item.valid?
    assert item.errors.of_kind?(:movie_id, :taken)
  end

  test "rejects a movie once the list is full" do
    list = movie_lists(:one)
    (MovieList::MAX_MOVIES - list.movie_list_items.count).times do |i|
      list.movie_list_items.create!(movie: Movie.create!(tmdb_id: i + 1, details: { title: "Movie #{i}" }))
    end

    extra = Movie.create!(tmdb_id: 999_999, details: { title: "One too many" })
    item = list.movie_list_items.build(movie: extra)
    assert_not item.valid?
    assert_includes(item.errors[:base], "A list can hold at most 20 movies.")
  end

  test "adding a movie updates the list's updated_at" do
    list = movie_lists(:one)
    arrival = Movie.create!(tmdb_id: 329865, details: { title: "Arrival" })

    assert_changes(-> { list.reload.updated_at }) do
      travel(1.minute) { list.movie_list_items.create!(movie: arrival) }
    end
  end
end
