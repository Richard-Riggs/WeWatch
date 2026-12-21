class Api::TagsController < ApplicationController
  allow_unauthenticated_access

  def index
    expires_in 1.day, public: true
    @tags = Tmdb::Tags::ALL
  end
end
