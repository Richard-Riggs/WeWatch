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

    def discover(page:, genre_ids: [], sort: nil, language: nil, provider_ids: [], tags: [])
      params = {
        page:,
        with_genres: Array(genre_ids).join("|").presence,
        with_original_language: original_language(language)
      }.merge(
        watch_provider_params(provider_ids),
        sort_params(sort, language)
      )

      # For keyword queries, we can't combine 'AND' and 'OR' in the same request, so to achieve that effect we have to
      # run multiple queries and merge. This is somewhat inefficient, but it's offset by the fact that having multiple
      # keywords in a query dramatically reduces the total number of results (and therefore pages).
      pages = Tags.keyword_queries(tags).map do |keywords|
        get("discover/movie", params.merge(with_keywords: keywords), 6.hours)
      end
      pages.one? ? pages.first : merge_pages(pages, sort)
    end

    def search(page:, query:)
      get("search/movie", { page:, query: query.presence }, 1.hour)
    end

    def genres
      get("genre/movie/list", {}, 1.week)
    end

    def watch_providers
      get("watch/providers/movie", { watch_region: "US" }, 1.week)
    end

    def movie(id)
      get("movie/#{Integer(id)}", {}, 1.day)
    end

    def movie_details(id)
      get("movie/#{Integer(id)}", { append_to_response: "credits,keywords,release_dates,watch/providers" }, 1.day)
    end

    private
      def merge_pages(pages, sort)
        field = { "rating" => :vote_average, "release_date" => :release_date }.fetch(sort, :popularity)
        results = pages.flat_map { |page| page[:results] }.uniq { |movie| movie[:id] }

        {
          page: pages.first[:page],
          results: results.sort_by { |movie| movie[field] }.reverse,
          total_pages: pages.pluck(:total_pages).max,
          total_results: pages.sum { |page| page[:total_results] }
        }
      end

      def original_language(language)
        return if language == "all"
        language.to_s.match?(/\A[a-z]{2}\z/) ? language : "en"
      end

      def watch_provider_params(ids)
        provider_ids = StreamingServices.provider_ids_for(ids)
        return {} if provider_ids.empty?

        { watch_region: "US", with_watch_providers: provider_ids.join("|") }
      end

      # Vote-count floors keep obscure titles with a handful of votes out of the results.
      def sort_params(sort, language)
        case sort
        when "rating"
          { sort_by: "vote_average.desc", "vote_count.gte": top_rated_floor(language) }
        when "release_date"
          { sort_by: "primary_release_date.desc", "primary_release_date.lte": Date.current.iso8601, "vote_count.gte": 10 }
        else
          { sort_by: "popularity.desc", "vote_count.gte": 10 }
        end
      end

      # Far fewer people rate films outside English, so using the same floor would empty out results for smaller languages.
      def top_rated_floor(language)
        original_language(language).in?([ nil, "en" ]) ? 300 : 20
      end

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
