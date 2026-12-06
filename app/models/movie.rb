class Movie < ApplicationRecord
  has_many :movie_list_items

  store_accessor :details, :title, :poster_path, :release_date, :runtime

  validates :tmdb_id, presence: true, uniqueness: true
  validates :details, presence: true
end
