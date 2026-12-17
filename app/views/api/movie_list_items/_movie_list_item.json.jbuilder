json.extract! movie_list_item, :id, :created_at
json.movie do
  json.id movie_list_item.movie.tmdb_id
  json.extract! movie_list_item.movie, :title, :poster_path, :backdrop_path, :release_date, :runtime, :overview
  json.genre_ids Array(movie_list_item.movie.genres).map { |genre| genre["id"] }
end
