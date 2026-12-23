require "test_helper"

class DiscoverPresetsTest < ActiveSupport::TestCase
  FIXED_TITLES = [ "Popular right now", "New on Netflix" ].freeze

  test "for returns the same order for the same date and a different one the next day" do
    assert_equal(titles("2026-06-01"), titles("2026-06-01"))
    assert_not_equal(titles("2026-06-01"), titles("2026-06-02"))
  end

  test "for puts the fixed presets first" do
    assert_equal(FIXED_TITLES, titles("2026-06-01").first(2))
    assert_equal(FIXED_TITLES, titles("2026-06-02").first(2))
  end

  test "for puts seasonal presets after the fixed ones, only in season" do
    assert_not_includes(titles("2026-11-30"), "Christmas movies")
    assert_equal("Christmas movies", titles("2026-12-01").third)
    assert_equal("Christmas movies", titles("2026-12-31").third)
    assert_not_includes(titles("2027-01-01"), "Christmas movies")
  end

  test "for includes a season that spans New Year" do
    with_presets({ title: "New Year", filters: {}, start_date: "12-15", end_date: "01-05" }) do
      assert_not_includes(titles("2026-12-14"), "New Year")
      assert_includes(titles("2026-12-15"), "New Year")
      assert_includes(titles("2027-01-05"), "New Year")
      assert_not_includes(titles("2027-01-06"), "New Year")
    end
  end

  test "for keeps presets with the same tag group or genre apart" do
    with_presets(
      { title: "Story", filters: { tags: [ "heists" ] } },
      { title: "Story", filters: { tags: [ "time-travel" ] } },
      { title: "Horror", filters: { genre_ids: [ 27 ] } },
      { title: "Horror", filters: { genre_ids: [ 27 ], sort: "rating" } }
    ) { assert_no_similar_neighbours }
  end

  test "for keeps presets with the same service apart" do
    with_presets(
      { title: "Netflix", filters: { provider_ids: [ 8 ] } },
      { title: "Netflix", filters: { provider_ids: [ 8 ], sort: "rating" } },
      { title: "Disney+", filters: { provider_ids: [ 337 ] } },
      { title: "Disney+", filters: { provider_ids: [ 337 ], sort: "rating" } }
    ) { assert_no_similar_neighbours }
  end

  test "for returns every preset when similar ones can't be kept apart" do
    with_presets(*Array.new(3) { { title: "Horror", filters: { genre_ids: [ 27 ] } } }) do
      assert_equal([ "Fixed", "Horror", "Horror", "Horror" ], titles("2026-06-01"))
    end
  end

  test "every preset has a unique title and known tags" do
    preset_titles = DiscoverPresets::ALL.pluck(:title)
    tags = DiscoverPresets::ALL.flat_map { |preset| preset[:filters][:tags].to_a }

    assert_equal(preset_titles.uniq, preset_titles)
    assert_empty(tags - Tmdb::Tags::ALL.pluck(:slug))
  end

  test "every season has a valid start and end date" do
    DiscoverPresets::ALL.select { |preset| preset[:start_date] || preset[:end_date] }.each do |preset|
      preset.values_at(:start_date, :end_date).each do |date|
        assert_match(/\A\d{2}-\d{2}\z/, date, preset[:title])
        assert(Date.valid_date?(2028, *date.split("-").map(&:to_i)), "#{preset[:title]}: #{date}")
      end
    end
  end

  private
    def titles(date)
      DiscoverPresets.for(Date.parse(date)).pluck(:title)
    end

    def with_presets(*presets, &)
      stub_const(DiscoverPresets, :ALL, [ { title: "Fixed", filters: {}, fixed: true }, *presets ], &)
    end

    def assert_no_similar_neighbours
      30.times do |day|
        order = titles((Date.new(2026, 6, 1) + day).iso8601)
        assert(order.each_cons(2).none? { |first, second| first == second }, order.inspect)
      end
    end
end
