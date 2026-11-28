class Api::MoviesController < ApplicationController
  allow_unauthenticated_access
  rescue_from Tmdb::Client::Error do |e|
    Rails.error.report(e, handled: true)
    head :bad_gateway
  end
  rescue_from Tmdb::Client::NotFound, with: -> { head :not_found }
  rate_limit to: 10, within: 1.minute, with: -> { render_too_many_requests }

  def index
    client = Tmdb::Client.new
    page = params[:page].to_i.clamp(1, 500)

    if params[:query].blank?
      @movies_response = client.discover(page: page, genre_ids: params[:genre_ids])
    else
      @movies_response = client.search(page: page, query: params[:query])
    end
  end

  def show
    @movie = Tmdb::Client.new.discover(page: 1)[0]
  end
end
