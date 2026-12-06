class MovieList < ApplicationRecord
  MAX_MOVIES = 20

  belongs_to :user
  has_many :movie_list_items, -> { order(:created_at) }, dependent: :delete_all
  has_many :movies, through: :movie_list_items

  normalizes :name, with: ->(name) { name.squish }

  validates :name, presence: true, length: { maximum: 60 }
end
