json.extract! movie_list, :id, :name, :updated_at
json.last_added_at movie_list.movie_list_items.map(&:created_at).max
json.movie_count movie_list.movie_list_items.size
json.movie_ids movie_list.movie_list_items.map { |item| item.movie.tmdb_id }
