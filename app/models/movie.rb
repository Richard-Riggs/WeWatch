class Movie < ApplicationRecord
  has_many :movie_list_items

  store_accessor :details, :title, :poster_path, :release_date, :runtime, :backdrop_path, :overview, :genres

  validates :tmdb_id, presence: true, uniqueness: true
  validates :details, presence: true

  def self.import(tmdb_id, client: Tmdb::Client.new)
    find_by(tmdb_id:) || create_or_find_by!(tmdb_id:) do |movie|
      movie.details = client.movie(tmdb_id)
    end
  end
end
