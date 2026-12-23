module DiscoverPresets
  ALL = [
    { title: "Popular right now", filters: {}, fixed: true },
    { title: "New on Netflix", filters: { provider_ids: [ 8 ], sort: "release_date" }, fixed: true },
    { title: "Top rated", filters: { sort: "rating" } },
    { title: "Popular horror", filters: { genre_ids: [ 27 ] } },
    { title: "Comedy", filters: { genre_ids: [ 35 ] } },
    { title: "New on Disney+", filters: { provider_ids: [ 337 ], sort: "release_date" } }
  ].freeze

  def self.for(date)
    fixed, rotating = ALL.partition { |preset| preset[:fixed] }
    fixed + spread_out(rotating.shuffle(random: Random.new(date.jd)), after: fixed.last)
  end

  def self.spread_out(presets, after:)
    remaining = presets.dup
    previous = after
    Array.new(presets.size) do
      # Takes the first remaining preset that has different genres and providers, or the next in line if they all do.
      index = remaining.index { |preset| !keys(preset).intersect?(keys(previous)) } || 0
      previous = remaining.delete_at(index)
    end
  end

  def self.keys(preset)
    filters = preset[:filters]
    Tmdb::Tags.find_all(filters[:tags]).pluck(:group) +
      Array(filters[:genre_ids]).map { |id| "genre:#{id}" } +
      Array(filters[:provider_ids]).map { |id| "service:#{id}" }
  end
  private_class_method :spread_out, :keys
end
