class MovieListItem < ApplicationRecord
  belongs_to :movie_list, touch: true
  belongs_to :movie

  validates :movie_id, uniqueness: { scope: :movie_list_id, message: "is already on this list" }
  validate :movie_list_has_room, on: :create

  private
    def movie_list_has_room
      return unless movie_list

      if movie_list.movie_list_items.count >= MovieList::MAX_MOVIES
        errors.add(:base, "A list can hold at most #{MovieList::MAX_MOVIES} movies.")
      end
    end
end
