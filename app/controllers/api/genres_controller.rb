class Api::GenresController < ApplicationController
  include TmdbErrorHandling
  allow_unauthenticated_access

  def index
    expires_in 1.day, public: true
    @genres = Tmdb::Client.new.genres[:genres]
  end
end
