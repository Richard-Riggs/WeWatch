module Tmdb
  module StreamingServices
    # TMDB (which is getting its provider data from JustWatch) returns different streaming tiers of the same service
    # (say, a standard tier and an ad-supported / free tier) as separate provider IDs. There isn't currently a bulletproof
    # way to programmatically group together tiers with 100% consistency using the data that the API provides. Insofar
    # as we are grouping together these tiers and limiting the number of selectable streaming options
    # (which I think makes for a better overall UX), we are hard-coding these for now. We may want to implement some
    # sort of automated system for checking for new tiers/etc., but I think this will require some degree of manual
    # curation regardless.
    ALL = [
      { id: 8, name: "Netflix", provider_ids: [ 8, 1796 ] },
      { id: 9, name: "Prime Video", provider_ids: [ 9, 2100, 613 ] },
      { id: 337, name: "Disney Plus", provider_ids: [ 337 ] },
      { id: 1899, name: "HBO Max", provider_ids: [ 1899 ] },
      { id: 15, name: "Hulu", provider_ids: [ 15 ] },
      { id: 350, name: "Apple TV+", provider_ids: [ 350 ] },
      { id: 386, name: "Peacock", provider_ids: [ 386, 387 ] },
      { id: 2303, name: "Paramount+", provider_ids: [ 2303, 2616 ] },
      { id: 258, name: "Criterion Channel", provider_ids: [ 258 ] },
      { id: 34, name: "MGM+", provider_ids: [ 34 ] },
      { id: 99, name: "Shudder", provider_ids: [ 99 ] },
      { id: 73, name: "Tubi", provider_ids: [ 73 ] },
      { id: 300, name: "Pluto TV", provider_ids: [ 300 ] },
      { id: 207, name: "The Roku Channel", provider_ids: [ 207 ] },
      { id: 538, name: "Plex", provider_ids: [ 538 ] },
      { id: 191, name: "Kanopy", provider_ids: [ 191 ] },
      { id: 212, name: "Hoopla", provider_ids: [ 212 ] }
    ].freeze

    def self.provider_ids_for(ids)
      ids = Array(ids).filter_map { |id| Integer(id, exception: false) }
      ALL.select { |service| ids.include?(service[:id]) }.flat_map { |service| service[:provider_ids] }
    end
  end
end
