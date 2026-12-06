class Api::MovieListsController < ApplicationController
  before_action :set_movie_list, only: %i[show update destroy]
  after_action :verify_authorized, except: :index
  after_action :verify_policy_scoped, only: :index

  def index
    @movie_lists = policy_scope(MovieList).includes(movie_list_items: :movie).order(updated_at: :desc)
  end

  def show
  end

  def create
    @movie_list = Current.user.movie_lists.new(movie_list_params)
    authorize @movie_list

    if @movie_list.save
      render :show, status: :created
    else
      render json: { errors: @movie_list.errors.to_hash(true) }, status: :unprocessable_content
    end
  end

  def update
    if @movie_list.update(movie_list_params)
      render :show
    else
      render json: { errors: @movie_list.errors.to_hash(true) }, status: :unprocessable_content
    end
  end

  def destroy
    @movie_list.destroy!
    head :no_content
  end

  private
    def set_movie_list
      @movie_list = policy_scope(MovieList).includes(movie_list_items: :movie).find(params[:id])
      authorize @movie_list
    end

    def movie_list_params
      params.permit(:name)
    end
end
