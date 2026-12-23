class Api::MoviesController < ApplicationController
  include TmdbErrorHandling
  allow_unauthenticated_access
  rate_limit to: 300, within: 1.minute, with: -> { render_too_many_requests }

  def index
    client = Tmdb::Client.new
    page = params[:page].to_i.clamp(1, 500)

    if params[:query].blank?
      @movies_response = client.discover(
        page: page,
        genre_ids: params[:genre_ids],
        sort: params[:sort],
        language: params[:language],
        provider_ids: params[:provider_ids],
        tags: params[:tags]
      )
    else
      @movies_response = client.search(page: page, query: params[:query])
    end
  end

  def show
    @movie = Tmdb::Client.new.movie_details(params[:id])
    @details = Tmdb::MovieDetails.new(@movie)
  end
end
