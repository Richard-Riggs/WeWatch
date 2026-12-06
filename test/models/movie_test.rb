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
end
