module Tmdb
  class MovieDetails
    CAST_LIMIT = 12

    def initialize(data)
      @data = data
    end

    def director
      @data.dig(:credits, :crew).to_a.find { |member| member[:job] == "Director" }&.dig(:name)
    end

    def certification
      us = @data.dig(:release_dates, :results).to_a.find { |result| result[:iso_3166_1] == "US" }
      rated = us.to_h[:release_dates].to_a.select { |release| release[:certification].present? }
      (rated.find { |release| release[:type] == 3 } || rated.first)&.dig(:certification)
    end

    def cast
      @data.dig(:credits, :cast).to_a.sort_by { |member| member[:order] }.first(CAST_LIMIT).map do |member|
        member.slice(:id, :name, :character, :profile_path)
      end
    end

    def tags
      keyword_ids = @data.dig(:keywords, :keywords).to_a.pluck(:id)
      Tags::ALL.select { |tag| tag[:keyword_ids].intersect?(keyword_ids) }
    end

    # Grouped through StreamingServices so tiers and channels of one service show once.
    def streaming_providers
      providers = @data.dig(:"watch/providers", :results, :US, :flatrate).to_a

      StreamingServices::ALL.filter_map do |service|
        matches = providers.select { |provider| service[:provider_ids].include?(provider[:provider_id]) }
        next if matches.empty?

        logo = matches.find { |provider| provider[:provider_id] == service[:id] } || matches.first
        service.slice(:id, :name).merge(logo_path: logo[:logo_path])
      end
    end
  end
end
