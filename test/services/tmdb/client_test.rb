require "test_helper"

class Tmdb::ClientTest < ActiveSupport::TestCase
  DISCOVER_URL = "https://api.themoviedb.org/3/discover/movie"
  EMPTY_PAGE = { page: 1, results: [], total_pages: 0, total_results: 0 }.to_json

  setup do
    @client = Tmdb::Client.new
  end

  test "discover sorts by popularity by default, with a vote count floor" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10", with_original_language: "en")

    @client.discover(page: 1)

    assert_requested stub
  end

  test "discover joins genre ids with a pipe so any genre matches" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10", with_original_language: "en", with_genres: "27|35")

    @client.discover(page: 1, genre_ids: [ "27", "35" ])

    assert_requested stub
  end

  test "discover sorts by rating with a vote count floor" do
    stub = stub_discover(page: "1", sort_by: "vote_average.desc", "vote_count.gte": "300", with_original_language: "en")

    @client.discover(page: 1, sort: "rating")

    assert_requested stub
  end

  test "discover uses a lower rating floor for languages other than English" do
    stub = stub_discover(page: "1", sort_by: "vote_average.desc", "vote_count.gte": "20", with_original_language: "ja")

    @client.discover(page: 1, sort: "rating", language: "ja")

    assert_requested stub
  end

  test "discover sorts by release date, excluding unreleased movies" do
    travel_to Date.new(2026, 12, 3) do
      stub = stub_discover(
        page: "1",
        sort_by: "primary_release_date.desc",
        "primary_release_date.lte": "2026-12-03",
        "vote_count.gte": "10",
        with_original_language: "en"
      )

      @client.discover(page: 1, sort: "release_date")

      assert_requested stub
    end
  end

  test "discover falls back to popularity for an unknown sort" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10", with_original_language: "en")

    @client.discover(page: 1, sort: "revenue")

    assert_requested stub
  end

  test "discover filters by a language code" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10", with_original_language: "ja")

    @client.discover(page: 1, language: "ja")

    assert_requested stub
  end

  test "discover sends no language filter for all languages" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10")

    @client.discover(page: 1, language: "all")

    assert_requested stub
  end

  test "discover falls back to English for a malformed language code" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10", with_original_language: "en")

    @client.discover(page: 1, language: "en-US")

    assert_requested stub
  end

  test "discover expands services to all their tiers, joined with a pipe, in the US" do
    stub = stub_discover(
      page: "1",
      sort_by: "popularity.desc",
      "vote_count.gte": "10",
      with_original_language: "en",
      watch_region: "US",
      with_watch_providers: "8|1796|9|2100|613"
    )

    @client.discover(page: 1, provider_ids: [ "8", "9" ])

    assert_requested stub
  end

  test "discover ignores unknown and malformed provider ids" do
    stub = stub_discover(
      page: "1",
      sort_by: "popularity.desc",
      "vote_count.gte": "10",
      with_original_language: "en",
      watch_region: "US",
      with_watch_providers: "8|1796"
    )

    @client.discover(page: 1, provider_ids: [ "8", "999", "8abc" ])

    assert_requested stub
  end

  test "discover sends no provider params when no provider ids are valid" do
    stub = stub_discover(page: "1", sort_by: "popularity.desc", "vote_count.gte": "10", with_original_language: "en")

    @client.discover(page: 1, provider_ids: [ "999", "abc" ])

    assert_requested stub
  end

  test "discover joins a tag's keywords with a pipe so any keyword matches" do
    stub = stub_discover(
      page: "1",
      sort_by: "popularity.desc",
      "vote_count.gte": "10",
      with_original_language: "en",
      with_keywords: "10051|642"
    )

    @client.discover(page: 1, tags: "heists")

    assert_requested stub
  end

  test "discover merges the keyword combinations of several tags" do
    stub_keywords("10051,207317", total_pages: 1, results: [ { id: 1, popularity: 5 }, { id: 2, popularity: 1 } ])
    stub_keywords("642,207317", total_pages: 3, results: [ { id: 3, popularity: 9 }, { id: 1, popularity: 5 } ])

    page = @client.discover(page: 1, tags: "heists,christmas")

    assert_equal([ 3, 1, 2 ], page[:results].pluck(:id))
    assert_equal(3, page[:total_pages])
  end

  test "discover sorts merged results by rating" do
    stub_keywords("10051,207317", results: [ { id: 1, popularity: 9, vote_average: 6.5 } ])
    stub_keywords("642,207317", results: [ { id: 2, popularity: 1, vote_average: 8.1 } ])

    page = @client.discover(page: 1, sort: "rating", tags: "heists,christmas")

    assert_equal([ 2, 1 ], page[:results].pluck(:id))
  end

  test "discover sorts merged results by release date" do
    stub_keywords("10051,207317", results: [ { id: 1, popularity: 9, release_date: "1988-07-15" } ])
    stub_keywords("642,207317", results: [ { id: 2, popularity: 1, release_date: "2023-12-01" } ])

    page = @client.discover(page: 1, sort: "release_date", tags: "heists,christmas")

    assert_equal([ 2, 1 ], page[:results].pluck(:id))
  end

  test "movie fetches details by id" do
    stub = stub_request(:get, "https://api.themoviedb.org/3/movie/329865")
      .to_return(body: { id: 329865, title: "Arrival" }.to_json, headers: { "Content-Type" => "application/json" })

    assert_equal("Arrival", @client.movie("329865")[:title])
    assert_requested stub
  end

  test "movie raises NotFound for an unknown id" do
    stub_request(:get, "https://api.themoviedb.org/3/movie/1").to_return(status: 404)

    assert_raises(Tmdb::Client::NotFound) { @client.movie(1) }
  end

  test "movie_details fetches credits, keywords, release dates and providers in one request" do
    stub = stub_tmdb_movie_details(329865)

    assert_equal("Arrival", @client.movie_details(329865)[:title])
    assert_requested stub
  end

  test "movie_details raises NotFound for an unknown id" do
    stub_request(:get, "https://api.themoviedb.org/3/movie/1").with(query: hash_including({})).to_return(status: 404)

    assert_raises(Tmdb::Client::NotFound) { @client.movie_details(1) }
  end

  test "watch_providers fetches the US movie providers" do
    body = { results: [ { provider_id: 8, provider_name: "Netflix", logo_path: "/netflix.jpg" } ] }
    stub = stub_request(:get, "https://api.themoviedb.org/3/watch/providers/movie")
      .with(query: { watch_region: "US" })
      .to_return(body: body.to_json, headers: { "Content-Type" => "application/json" })

    assert_equal([ 8 ], @client.watch_providers[:results].pluck(:provider_id))
    assert_requested stub
  end

  private
    def stub_discover(query)
      stub_request(:get, DISCOVER_URL)
        .with(query: query)
        .to_return(body: EMPTY_PAGE, headers: { "Content-Type" => "application/json" })
    end

    def stub_keywords(keywords, results:, total_pages: 1)
      body = { page: 1, results:, total_pages:, total_results: results.size }
      stub_request(:get, DISCOVER_URL)
        .with(query: hash_including(with_keywords: keywords))
        .to_return(body: body.to_json, headers: { "Content-Type" => "application/json" })
    end
end
