module TmdbErrorHandling
  extend ActiveSupport::Concern

  included do
    rescue_from Tmdb::Client::Error do |e|
      Rails.error.report(e, handled: true)
      head :bad_gateway
    end

    rescue_from Tmdb::Client::NotFound, with: -> { head :not_found }
  end
end
