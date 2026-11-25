class Api::MoviesController < ApplicationController
  allow_unauthenticated_access
  rate_limit to: 10, within: 1.minute, with: -> { render_too_many_requests }

  def index
    @movies_response = Tmdb::Client.new.discover(params.expect(:page))
  end

  def show
    @movie = Tmdb::Client.new.discover(1)[0]
  end
end
