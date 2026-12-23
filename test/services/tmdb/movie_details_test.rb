require "test_helper"

class Tmdb::MovieDetailsTest < ActiveSupport::TestCase
  test "director is the first crew member with the Director job" do
    crew = [
      { name: "Eric Heisserer", job: "Screenplay" },
      { name: "Denis Villeneuve", job: "Director" },
      { name: "Someone Else", job: "Director" }
    ]

    assert_equal("Denis Villeneuve", details(credits: { crew: }).director)
  end

  test "director is nil without a Director in the crew" do
    assert_nil(details(credits: { crew: [ { name: "Eric Heisserer", job: "Screenplay" } ] }).director)
  end

  test "certification prefers the theatrical release" do
    data = release_dates(us_release({ type: 5, certification: "R" }, { type: 3, certification: "PG-13" }))

    assert_equal("PG-13", details(data).certification)
  end

  test "certification falls back to the first non-blank rating" do
    data = release_dates(us_release({ type: 3, certification: "" }, { type: 4, certification: "R" }, { type: 5, certification: "PG" }))

    assert_equal("R", details(data).certification)
  end

  test "certification is nil when every US rating is blank" do
    data = release_dates(us_release({ type: 1, certification: "" }, { type: 3, certification: "" }))

    assert_nil(details(data).certification)
  end

  test "certification is nil without a US entry" do
    data = release_dates({ iso_3166_1: "GB", release_dates: [ { type: 3, certification: "12A" } ] })

    assert_nil(details(data).certification)
  end

  test "cast is the first 12 by order, with only the fields the detail needs" do
    cast = (0..12).map { |order| { id: order, name: "Actor #{order}", character: "Role #{order}", order:, profile_path: "/#{order}.jpg", popularity: 1.0 } }

    result = details(credits: { cast: cast.reverse }).cast

    assert_equal((0..11).to_a, result.pluck(:id))
    assert_equal({ id: 0, name: "Actor 0", character: "Role 0", profile_path: "/0.jpg" }, result.first)
  end

  test "tags matches any of a tag's keywords, in the Tags order" do
    assert_equal([ "based-on-a-book", "aliens" ], details(keywords(14909, 818)).tags.pluck(:slug))
  end

  test "tags ignores keywords without a tag" do
    assert_empty(details(keywords(1612)).tags)
  end

  test "streaming_providers shows tiers of one service once, with the service's name and main logo" do
    data = providers(flatrate: [ provider(2616, "/essential.png"), provider(2303, "/premium.png") ])

    assert_equal([ { id: 2303, name: "Paramount+", logo_path: "/premium.png" } ], details(data).streaming_providers)
  end

  test "streaming_providers uses the first tier's logo when the main tier is missing" do
    data = providers(flatrate: [ provider(1796, "/netflix-ads.png") ])

    assert_equal("/netflix-ads.png", details(data).streaming_providers.first[:logo_path])
  end

  test "streaming_providers follows the StreamingServices order" do
    data = providers(flatrate: [ provider(15, "/hulu.png"), provider(8, "/netflix.png") ])

    assert_equal([ "Netflix", "Hulu" ], details(data).streaming_providers.pluck(:name))
  end

  test "streaming_providers drops unknown providers and ignores rent and buy" do
    data = providers(flatrate: [ provider(582, "/channel.png") ], rent: [ provider(8, "/netflix.png") ], buy: [ provider(9, "/prime.png") ])

    assert_empty(details(data).streaming_providers)
  end

  test "streaming_providers is empty without a US entry" do
    data = { "watch/providers": { results: { GB: { flatrate: [ provider(8, "/netflix.png") ] } } } }

    assert_empty(details(data).streaming_providers)
  end

  test "every field is nil or empty for an empty response" do
    movie = details({})

    assert_nil(movie.director)
    assert_nil(movie.certification)
    assert_empty(movie.cast)
    assert_empty(movie.tags)
    assert_empty(movie.streaming_providers)
  end

  private
    def details(data)
      Tmdb::MovieDetails.new(data)
    end

    def keywords(*ids)
      { keywords: { keywords: ids.map { |id| { id:, name: "Keyword #{id}" } } } }
    end

    def release_dates(*results)
      { release_dates: { results: } }
    end

    def us_release(*dates)
      { iso_3166_1: "US", release_dates: dates }
    end

    def providers(**types)
      { "watch/providers": { results: { US: types } } }
    end

    def provider(provider_id, logo_path)
      { provider_id:, provider_name: "Provider #{provider_id}", logo_path: }
    end
end
