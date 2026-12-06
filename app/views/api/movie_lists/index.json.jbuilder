json.movie_lists @movie_lists do |movie_list|
  json.partial! "api/movie_lists/movie_list", movie_list: movie_list
  json.poster_paths movie_list.movie_list_items.first(4).filter_map { |item| item.movie.poster_path }
end
