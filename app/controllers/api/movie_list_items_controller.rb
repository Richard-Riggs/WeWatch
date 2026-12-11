class Api::MovieListItemsController < ApplicationController
  include TmdbErrorHandling

  before_action :set_movie_list
  after_action :verify_authorized

  def create
    tmdb_id = Integer(params.expect(:tmdb_id), exception: false)
    return head :bad_request unless tmdb_id

    @movie_list_item = @movie_list.movie_list_items.build(movie: Movie.import(tmdb_id))

    if @movie_list_item.save
      render status: :created
    else
      render json: { errors: @movie_list_item.errors.to_hash(true) }, status: :unprocessable_content
    end
  end

  def destroy
    @movie_list
      .movie_list_items
      .joins(:movie)
      .find_by(movies: { tmdb_id: params[:tmdb_id] })
      &.destroy!

    head :no_content
  end

  private
    def set_movie_list
      @movie_list = policy_scope(MovieList).find(params[:movie_list_id])
      authorize @movie_list, :update?
    end
end
