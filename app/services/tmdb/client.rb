module Tmdb
  class Client
    class Error < StandardError; end
    class NotFound < Error; end

    def initialize
      @connection = Faraday.new(url: "https://api.themoviedb.org/3/") do |builder|
        builder.request :authorization, "Bearer", -> { Rails.application.credentials.dig(:tmdb, :read_access_token) }
        builder.request :json
        builder.request :retry,
                        max: 2,
                        interval: 0.5,
                        max_interval: 2,
                        backoff_factor: 2,
                        retry_statuses: [ 429, 502, 503 ]

        builder.response :raise_error
        builder.response :json, parser_options: { symbolize_names: true }

        builder.options.timeout = 5
      end
    end

    def discover(page:, genre_ids: [])
      get("discover/movie", { page:, with_genres: Array(genre_ids).join("|").presence }, 6.hours)
    end

    def search(page:, query:)
      get("search/movie", { page:, query: query.presence }, 1.hour)
    end

    def genres
      get("genre/movie/list", {}, 1.week)
    end

    private
      def get(path, params, expires_in)
        params = params.compact
        Rails.cache.fetch([ "tmdb", path, params ], expires_in:) do
          @connection.get(path, params).body
        end
      rescue Faraday::ResourceNotFound
        raise NotFound
      rescue Faraday::Error => e
        raise Error, e.message
      end
  end
end
