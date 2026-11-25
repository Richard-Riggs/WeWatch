json.page @movies_response[:page]
json.results @movies_response[:results], partial: "api/movies/movie", as: :movie
json.total_pages @movies_response[:total_pages]
json.total_results @movies_response[:total_results]
