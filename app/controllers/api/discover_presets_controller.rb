class Api::DiscoverPresetsController < ApplicationController
  allow_unauthenticated_access

  def index
    @discover_presets = DiscoverPresets::ALL
  end
end
