Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    get "status", to: "status#show"
    resource :session, only: %i[show create destroy]
    resource :registration, only: :create
    resources :passwords, param: :token, only: %i[create update]
    resources :movies, only: %i[index show], constraints: { id: /\d+/ }
    resources :genres, only: :index
    resources :watch_providers, only: :index
    resources :tags, only: :index
    resources :discover_presets, only: :index
    resources :movie_lists, path: "lists", only: %i[index show create update destroy] do
      resources :items, controller: "movie_list_items", only: %i[create destroy], param: :tmdb_id
    end
  end

  # SPA pages that the server links to (e.g. from emails). The catch-all below
  # serves them anyway; naming them gives mailers a *_url helper.
  get "password/reset/:token", to: "spa#show", as: :password_reset_page

  root "spa#show"
  get "*path", to: "spa#show", format: false, constraints: ->(req) { !req.path.start_with?("/api", "/cable", "/rails") }
end
