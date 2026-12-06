require "test_helper"

class MovieTest < ActiveSupport::TestCase
  test "reads TMDb fields from details" do
    movie = movies(:dune)
    assert_equal("Dune", movie.title)
    assert_equal(155, movie.runtime)
  end

  test "requires a unique tmdb_id" do
    movie = Movie.new(tmdb_id: movies(:dune).tmdb_id, details: { title: "Dune" })
    assert_not movie.valid?
    assert movie.errors.of_kind?(:tmdb_id, :taken)
  end

  test "import stores a new movie from TMDb" do
    stub = stub_tmdb_movie(329865)

    movie = assert_difference("Movie.count", 1) { Movie.import(329865) }

    assert_equal("Arrival", movie.title)
    assert_equal(116, movie.runtime)
    assert_requested stub
  end

  test "import returns a stored movie without calling TMDb" do
    assert_no_difference("Movie.count") do
      assert_equal(movies(:dune), Movie.import(movies(:dune).tmdb_id))
    end
    assert_not_requested :get, /api\.themoviedb\.org/
  end
end
