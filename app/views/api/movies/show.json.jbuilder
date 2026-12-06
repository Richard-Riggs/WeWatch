json.movie do
  json.extract! @movie, :id, :title, :overview, :tagline, :poster_path, :backdrop_path, :release_date, :runtime, :vote_average
  json.genres @movie[:genres], partial: "api/genres/genre", as: :genre
end
