module DiscoverPresets
  ALL = [
    { title: "Popular right now", filters: {}, fixed: true },
    { title: "New on Netflix", filters: { provider_ids: [ 8 ], sort: "release_date" }, fixed: true },
    { title: "Top rated", filters: { sort: "rating" } },
    { title: "Popular horror", filters: { genre_ids: [ 27 ] } },
    { title: "Comedy", filters: { genre_ids: [ 35 ] } },
    { title: "New on Disney+", filters: { provider_ids: [ 337 ], sort: "release_date" } },
    { title: "New on HBO Max", filters: { provider_ids: [ 1899 ], sort: "release_date" } },
    { title: "New on Prime Video", filters: { provider_ids: [ 9 ], sort: "release_date" } },
    { title: "Free on Tubi", filters: { provider_ids: [ 73 ] } },
    { title: "Scary on Shudder", filters: { provider_ids: [ 99 ] } },
    { title: "From the Criterion Channel", filters: { provider_ids: [ 258 ], sort: "rating" } },
    { title: "Literary adaptations", filters: { tags: [ "based-on-a-book" ] } },
    { title: "Based on a true story", filters: { tags: [ "based-on-a-true-story" ] } },
    { title: "True crime stories", filters: { tags: [ "based-on-a-true-story" ], genre_ids: [ 80 ] } },
    { title: "Great biopics", filters: { tags: [ "biopics" ], sort: "rating" } },
    { title: "Comic book movies", filters: { tags: [ "based-on-a-comic" ] } },
    { title: "YA adaptations", filters: { tags: [ "based-on-a-ya-novel" ] } },
    { title: "From page to stage to screen", filters: { tags: [ "based-on-a-play-or-musical" ] } },
    { title: "Video games on screen", filters: { tags: [ "based-on-a-video-game" ] } },
    { title: "Children's books on screen", filters: { tags: [ "based-on-a-children-s-book" ] } },
    { title: "Fairy tales", filters: { tags: [ "fairy-tales" ] } },
    { title: "Remakes", filters: { tags: [ "remakes" ] } },
    { title: "Heists", filters: { tags: [ "heists" ] } },
    { title: "Time travel", filters: { tags: [ "time-travel" ] } },
    { title: "Revenge thrillers", filters: { tags: [ "revenge" ], genre_ids: [ 53 ] } },
    { title: "Coming of age", filters: { tags: [ "coming-of-age" ] } },
    { title: "Road trips", filters: { tags: [ "road-trips" ] } },
    { title: "Fight to survive", filters: { tags: [ "survival" ] } },
    { title: "Whodunits", filters: { tags: [ "whodunits" ] } },
    { title: "Conspiracy thrillers", filters: { tags: [ "conspiracies" ] } },
    { title: "Prison breaks and prison dramas", filters: { tags: [ "prison" ] } },
    { title: "On the run", filters: { tags: [ "on-the-run" ] } },
    { title: "Undercover", filters: { tags: [ "undercover" ] } },
    { title: "Courtroom dramas", filters: { tags: [ "courtroom" ] } },
    { title: "Disaster movies", filters: { tags: [ "disaster" ] } },
    { title: "Superheroes", filters: { tags: [ "superheroes" ] } },
    { title: "Spies", filters: { tags: [ "spies" ] } },
    { title: "Hitmen", filters: { tags: [ "hitmen" ] } },
    { title: "Serial killers", filters: { tags: [ "serial-killers" ] } },
    { title: "Gangsters and the mob", filters: { tags: [ "gangsters" ] } },
    { title: "Martial arts", filters: { tags: [ "martial-arts" ] } },
    { title: "Detectives", filters: { tags: [ "detectives" ] } },
    { title: "Dog movies", filters: { tags: [ "dogs" ] } },
    { title: "Talking animals", filters: { tags: [ "talking-animals" ] } },
    { title: "Robots and AI", filters: { tags: [ "robots-and-ai" ] } },
    { title: "Alien encounters", filters: { tags: [ "aliens" ] } },
    { title: "Zombies", filters: { tags: [ "zombies" ] } },
    { title: "Vampires", filters: { tags: [ "vampires" ] } },
    { title: "Werewolves", filters: { tags: [ "werewolves" ] } },
    { title: "Witches", filters: { tags: [ "witches" ] } },
    { title: "Ghost stories", filters: { tags: [ "ghosts" ] } },
    { title: "Haunted houses", filters: { tags: [ "haunted-houses" ] } },
    { title: "Possessed", filters: { tags: [ "possession" ] } },
    { title: "Dinosaurs", filters: { tags: [ "dinosaurs" ] } },
    { title: "Dragons", filters: { tags: [ "dragons" ] } },
    { title: "Sharks", filters: { tags: [ "sharks" ] } },
    { title: "Slashers", filters: { tags: [ "slashers" ] } },
    { title: "Supernatural horror", filters: { tags: [ "supernatural-horror" ] } },
    { title: "Psychological horror", filters: { tags: [ "psychological-horror" ] } },
    { title: "Found footage", filters: { tags: [ "found-footage" ] } },
    { title: "Psychological thrillers", filters: { tags: [ "psychological-thrillers" ] } },
    { title: "Neo-noir", filters: { tags: [ "neo-noir" ] } },
    { title: "Classic film noir", filters: { tags: [ "film-noir" ], sort: "rating" } },
    { title: "Dark comedies", filters: { tags: [ "dark-comedy" ] } },
    { title: "Satire", filters: { tags: [ "satire" ] } },
    { title: "Parodies and spoofs", filters: { tags: [ "parody" ] } },
    { title: "Mockumentaries", filters: { tags: [ "mockumentary" ] } },
    { title: "Romcoms", filters: { tags: [ "romcoms" ] } },
    { title: "Musicals", filters: { tags: [ "musicals" ] } },
    { title: "Sports movies", filters: { tags: [ "sports" ] } },
    { title: "Dystopias", filters: { tags: [ "dystopia" ] } },
    { title: "After the apocalypse", filters: { tags: [ "post-apocalyptic" ] } },
    { title: "Lost in space", filters: { tags: [ "space" ] } },
    { title: "Period dramas", filters: { tags: [ "period-dramas" ] } },
    { title: "Stop motion", filters: { tags: [ "stop-motion" ] } },
    { title: "Anime", filters: { tags: [ "anime" ], language: "all" } },
    { title: "Black and white classics", filters: { tags: [ "black-and-white" ], sort: "rating" } },
    { title: "Indie gems", filters: { tags: [ "independent-films" ], sort: "rating" } },
    { title: "Small-town stories", filters: { tags: [ "small-towns" ] } },
    { title: "High school", filters: { tags: [ "high-school" ] } },
    { title: "New York stories", filters: { tags: [ "new-york-city" ] } },
    { title: "World War II", filters: { tags: [ "world-war-ii" ] } },
    { title: "Set in the '80s", filters: { tags: [ "the-1980s" ] } },
    { title: "Christmas movies", filters: { tags: [ "christmas" ] }, start_date: "12-01", end_date: "12-31" },
    { title: "Christmas comedies", filters: { tags: [ "christmas" ], genre_ids: [ 35 ] }, start_date: "12-01", end_date: "12-31" },
    { title: "Halloween", filters: { tags: [ "halloween" ] }, start_date: "10-01", end_date: "10-31" },
    { title: "Halloween for the family", filters: { tags: [ "halloween" ], genre_ids: [ 10751 ] }, start_date: "10-01", end_date: "10-31" },
    { title: "Thanksgiving", filters: { tags: [ "thanksgiving" ] }, start_date: "11-01", end_date: "11-30" }
  ].freeze

  def self.for(date)
    fixed, others = ALL.partition { |preset| preset[:fixed] }
    seasonal, rotating = others.partition { |preset| preset[:start_date] }
    leading = fixed + seasonal.select { |preset| in_season?(preset, date) }
    leading + spread_out(rotating.shuffle(random: Random.new(date.jd)), after: leading.last)
  end

  def self.in_season?(preset, date)
    today = date.strftime("%m-%d")
    start_date, end_date = preset.values_at(:start_date, :end_date)
    return today.between?(start_date, end_date) if start_date <= end_date

    today >= start_date || today <= end_date # spans New Year
  end

  def self.spread_out(presets, after:)
    remaining = presets.dup
    previous = after
    Array.new(presets.size) do
      # Takes the first remaining preset that has different genres and providers, or the next in line if they all do.
      index = remaining.index { |preset| !keys(preset).intersect?(keys(previous)) } || 0
      previous = remaining.delete_at(index)
    end
  end

  def self.keys(preset)
    filters = preset[:filters]
    Tmdb::Tags.find_all(filters[:tags]).pluck(:group) +
      Array(filters[:genre_ids]).map { |id| "genre:#{id}" } +
      Array(filters[:provider_ids]).map { |id| "service:#{id}" }
  end
  private_class_method :in_season?, :spread_out, :keys
end
