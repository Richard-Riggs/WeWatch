class Tmdb::Client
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

  def discover(page, type: :movie)
    @connection.get("discover/#{type}", { page: page }).body
  end
end
