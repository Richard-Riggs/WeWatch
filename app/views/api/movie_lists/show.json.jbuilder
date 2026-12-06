json.movie_list do
  json.partial! "api/movie_lists/movie_list", movie_list: @movie_list
  json.items @movie_list.movie_list_items, partial: "api/movie_list_items/movie_list_item", as: :movie_list_item
end
