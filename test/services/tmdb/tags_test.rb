require "test_helper"

class Tmdb::TagsTest < ActiveSupport::TestCase
  GROUPS = [
    "Source material", "Story", "Characters", "Creatures", "Genre style", "Format", "Holidays and seasons", "Setting"
  ].freeze

  test "keyword_queries returns a single nil without tags" do
    assert_equal([ nil ], Tmdb::Tags.keyword_queries(nil))
    assert_equal([ nil ], Tmdb::Tags.keyword_queries(""))
  end

  test "keyword_queries matches any keyword of a single tag" do
    assert_equal([ "10051|642" ], Tmdb::Tags.keyword_queries("heists"))
  end

  test "keyword_queries combines the keywords of two tags" do
    assert_equal([ "10051,207317", "642,207317" ], Tmdb::Tags.keyword_queries("heists,christmas"))
  end

  test "keyword_queries combines the keywords of three tags" do
    assert_equal([ "10051,207317,3133", "642,207317,3133" ], Tmdb::Tags.keyword_queries("heists,christmas,vampires"))
  end

  test "keyword_queries ignores unknown tags" do
    assert_equal([ "10051|642" ], Tmdb::Tags.keyword_queries("heists,nope"))
    assert_equal([ nil ], Tmdb::Tags.keyword_queries("nope"))
  end

  test "keyword_queries ignores tags past the maximum" do
    assert_equal(
      Tmdb::Tags.keyword_queries("heists,christmas,vampires"),
      Tmdb::Tags.keyword_queries("heists,christmas,vampires,dystopia")
    )
  end

  test "keyword_queries accepts arrays, extra spaces and repeated tags" do
    expected = Tmdb::Tags.keyword_queries("heists,christmas")

    assert_equal(expected, Tmdb::Tags.keyword_queries([ "heists", "christmas" ]))
    assert_equal(expected, Tmdb::Tags.keyword_queries(" heists , christmas,heists"))
  end

  test "every tag has a unique slug, a known group and a keyword" do
    slugs = Tmdb::Tags::ALL.pluck(:slug)

    assert_equal(slugs.uniq, slugs)
    assert_empty(Tmdb::Tags::ALL.pluck(:group).uniq - GROUPS)
    assert(Tmdb::Tags::ALL.all? { |tag| tag[:keyword_ids].any? })
  end
end
