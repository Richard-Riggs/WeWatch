class Api::WatchProvidersController < ApplicationController
  include TmdbErrorHandling
  allow_unauthenticated_access

  def index
    expires_in 1.day, public: true
    provider_results = Tmdb::Client.new.watch_providers[:results]
    logo_paths = provider_results.to_h { |provider| [ provider[:provider_id], provider[:logo_path] ] }
    @watch_providers = Tmdb::StreamingServices::ALL.filter_map do |service|
      service.slice(:id, :name).merge(logo_path: logo_paths[service[:id]]) if logo_paths.key?(service[:id])
    end
  end
end
