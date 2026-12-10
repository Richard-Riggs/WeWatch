json.extract! movie_list, :id, :name, :updated_at
json.movie_count movie_list.movie_list_items.size
json.movie_ids movie_list.movie_list_items.map { |item| item.movie.tmdb_id }
