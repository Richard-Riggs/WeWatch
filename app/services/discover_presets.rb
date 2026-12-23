module DiscoverPresets
  ALL = [
    { title: "Popular right now", filters: {} },
    { title: "New on Netflix", filters: { provider_ids: [ 8 ], sort: "release_date" } },
    { title: "Top rated", filters: { sort: "rating" } },
    { title: "Popular horror", filters: { genre_ids: [ 27 ] } },
    { title: "Comedy", filters: { genre_ids: [ 35 ] } },
    { title: "New on Disney+", filters: { provider_ids: [ 337 ], sort: "release_date" } }
  ].freeze
end
