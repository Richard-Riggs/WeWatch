class Api::GenresController < ApplicationController
  include TmdbErrorHandling
  allow_unauthenticated_access

  # I don't really consider 'TV Movie' to be a genre in the way that horror or comedy are genres.
  TV_MOVIE_GENRE_ID = 10770

  def index
    expires_in 1.day, public: true
    @genres = Tmdb::Client.new.genres[:genres].reject { |genre| genre[:id] == TV_MOVIE_GENRE_ID }
  end
end
