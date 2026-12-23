module TmdbTestHelper
  def stub_tmdb_movie(tmdb_id)
    stub_request(:get, "https://api.themoviedb.org/3/movie/#{tmdb_id}")
      .to_return(body: file_fixture("tmdb/movie_#{tmdb_id}.json").read, headers: { "Content-Type" => "application/json" })
  end

  def stub_tmdb_movie_details(tmdb_id)
    stub_request(:get, "https://api.themoviedb.org/3/movie/#{tmdb_id}")
      .with(query: { append_to_response: "credits,keywords,release_dates,watch/providers" })
      .to_return(body: file_fixture("tmdb/movie_details_#{tmdb_id}.json").read, headers: { "Content-Type" => "application/json" })
  end
end

ActiveSupport.on_load(:active_support_test_case) do
  include TmdbTestHelper
end
