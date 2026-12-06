json.extract! movie_list, :id, :name, :updated_at
json.movie_count movie_list.movie_list_items.size
