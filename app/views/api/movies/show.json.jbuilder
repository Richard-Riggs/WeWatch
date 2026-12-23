json.movie do
  json.extract! @movie, :id, :title, :overview, :tagline, :poster_path, :backdrop_path, :release_date, :runtime, :vote_average
  json.genres @movie[:genres], partial: "api/genres/genre", as: :genre
  json.tags @details.tags, partial: "api/tags/tag", as: :tag
  json.certification @details.certification
  json.director @details.director
  json.cast @details.cast
  json.streaming_providers @details.streaming_providers, partial: "api/watch_providers/watch_provider", as: :watch_provider
end
