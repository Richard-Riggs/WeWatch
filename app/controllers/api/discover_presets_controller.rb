class Api::DiscoverPresetsController < ApplicationController
  allow_unauthenticated_access

  def index
    today = Time.current.in_time_zone("America/New_York").to_date
    @discover_presets = DiscoverPresets.for(today)
  end
end
