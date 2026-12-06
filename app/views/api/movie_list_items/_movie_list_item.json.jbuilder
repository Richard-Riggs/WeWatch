json.extract! movie_list_item, :id, :created_at
json.movie do
  json.id movie_list_item.movie.tmdb_id
  json.extract! movie_list_item.movie, :title, :poster_path, :release_date, :runtime
end
