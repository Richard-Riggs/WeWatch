module Tmdb
  module Tags
    MAX_SELECTED = 3

    ALL = [
      { slug: "based-on-a-book", label: "Based on a book", group: "Source material", keyword_ids: [ 818 ] },
      { slug: "based-on-a-true-story", label: "Based on a true story", group: "Source material", keyword_ids: [ 9672 ] },
      { slug: "biopics", label: "Biopics", group: "Source material", keyword_ids: [ 5565 ] },
      { slug: "based-on-a-comic", label: "Based on a comic", group: "Source material", keyword_ids: [ 9717, 18712 ] },
      { slug: "based-on-a-ya-novel", label: "Based on a YA novel", group: "Source material", keyword_ids: [ 246466 ] },
      { slug: "based-on-a-video-game", label: "Based on a video game", group: "Source material", keyword_ids: [ 41645 ] },
      { slug: "based-on-a-play-or-musical", label: "Based on a play or musical", group: "Source material", keyword_ids: [ 10181 ] },
      { slug: "based-on-a-tv-show", label: "Based on a TV show", group: "Source material", keyword_ids: [ 269769 ] },
      { slug: "based-on-a-children-s-book", label: "Based on a children's book", group: "Source material", keyword_ids: [ 15101 ] },
      { slug: "fairy-tales", label: "Fairy tales", group: "Source material", keyword_ids: [ 3205, 179411 ] },
      { slug: "remakes", label: "Remakes", group: "Source material", keyword_ids: [ 9714, 245230 ] },
      { slug: "heists", label: "Heists", group: "Story", keyword_ids: [ 10051, 642 ] },
      { slug: "time-travel", label: "Time travel", group: "Story", keyword_ids: [ 4379 ] },
      { slug: "revenge", label: "Revenge", group: "Story", keyword_ids: [ 9748 ] },
      { slug: "coming-of-age", label: "Coming of age", group: "Story", keyword_ids: [ 10683 ] },
      { slug: "road-trips", label: "Road trips", group: "Story", keyword_ids: [ 7312 ] },
      { slug: "survival", label: "Survival", group: "Story", keyword_ids: [ 10349 ] },
      { slug: "whodunits", label: "Whodunits", group: "Story", keyword_ids: [ 12570, 207046 ] },
      { slug: "conspiracies", label: "Conspiracies", group: "Story", keyword_ids: [ 10410 ] },
      { slug: "prison", label: "Prison", group: "Story", keyword_ids: [ 378 ] },
      { slug: "on-the-run", label: "On the run", group: "Story", keyword_ids: [ 10562 ] },
      { slug: "undercover", label: "Undercover", group: "Story", keyword_ids: [ 1568 ] },
      { slug: "amnesia", label: "Amnesia", group: "Story", keyword_ids: [ 1453 ] },
      { slug: "courtroom", label: "Courtroom", group: "Story", keyword_ids: [ 33519, 214780 ] },
      { slug: "disaster", label: "Disaster", group: "Story", keyword_ids: [ 10617, 5096 ] },
      { slug: "superheroes", label: "Superheroes", group: "Characters", keyword_ids: [ 9715 ] },
      { slug: "spies", label: "Spies", group: "Characters", keyword_ids: [ 470, 4289 ] },
      { slug: "hitmen", label: "Hitmen", group: "Characters", keyword_ids: [ 2708, 782 ] },
      { slug: "serial-killers", label: "Serial killers", group: "Characters", keyword_ids: [ 10714 ] },
      { slug: "gangsters", label: "Gangsters", group: "Characters", keyword_ids: [ 3149, 10391, 10291 ] },
      { slug: "martial-arts", label: "Martial arts", group: "Characters", keyword_ids: [ 779, 780 ] },
      { slug: "detectives", label: "Detectives", group: "Characters", keyword_ids: [ 703, 15167 ] },
      { slug: "vigilantes", label: "Vigilantes", group: "Characters", keyword_ids: [ 7002 ] },
      { slug: "dogs", label: "Dogs", group: "Characters", keyword_ids: [ 15162 ] },
      { slug: "talking-animals", label: "Talking animals", group: "Characters", keyword_ids: [ 267848, 11477 ] },
      { slug: "robots-and-ai", label: "Robots and AI", group: "Characters", keyword_ids: [ 310, 14544, 803 ] },
      { slug: "aliens", label: "Aliens", group: "Characters", keyword_ids: [ 9951, 14909 ] },
      { slug: "zombies", label: "Zombies", group: "Creatures", keyword_ids: [ 12377 ] },
      { slug: "vampires", label: "Vampires", group: "Creatures", keyword_ids: [ 3133 ] },
      { slug: "werewolves", label: "Werewolves", group: "Creatures", keyword_ids: [ 12564 ] },
      { slug: "witches", label: "Witches", group: "Creatures", keyword_ids: [ 616 ] },
      { slug: "ghosts", label: "Ghosts", group: "Creatures", keyword_ids: [ 162846 ] },
      { slug: "haunted-houses", label: "Haunted houses", group: "Creatures", keyword_ids: [ 3358 ] },
      { slug: "possession", label: "Possession", group: "Creatures", keyword_ids: [ 9712 ] },
      { slug: "dinosaurs", label: "Dinosaurs", group: "Creatures", keyword_ids: [ 12616 ] },
      { slug: "giant-monsters", label: "Giant monsters", group: "Creatures", keyword_ids: [ 161791, 11100 ] },
      { slug: "dragons", label: "Dragons", group: "Creatures", keyword_ids: [ 12554 ] },
      { slug: "sharks", label: "Sharks", group: "Creatures", keyword_ids: [ 15097, 2988 ] },
      { slug: "slashers", label: "Slashers", group: "Genre style", keyword_ids: [ 12339 ] },
      { slug: "body-horror", label: "Body horror", group: "Genre style", keyword_ids: [ 283085 ] },
      { slug: "psychological-horror", label: "Psychological horror", group: "Genre style", keyword_ids: [ 295907 ] },
      { slug: "supernatural-horror", label: "Supernatural horror", group: "Genre style", keyword_ids: [ 256183 ] },
      { slug: "found-footage", label: "Found footage", group: "Genre style", keyword_ids: [ 163053 ] },
      { slug: "psychological-thrillers", label: "Psychological thrillers", group: "Genre style", keyword_ids: [ 12565 ] },
      { slug: "neo-noir", label: "Neo-noir", group: "Genre style", keyword_ids: [ 207268 ] },
      { slug: "film-noir", label: "Film noir", group: "Genre style", keyword_ids: [ 9807 ] },
      { slug: "dark-comedy", label: "Dark comedy", group: "Genre style", keyword_ids: [ 10123 ] },
      { slug: "satire", label: "Satire", group: "Genre style", keyword_ids: [ 8201, 225012 ] },
      { slug: "parody", label: "Parody", group: "Genre style", keyword_ids: [ 9755, 11931 ] },
      { slug: "mockumentary", label: "Mockumentary", group: "Genre style", keyword_ids: [ 11800 ] },
      { slug: "romcoms", label: "Romcoms", group: "Genre style", keyword_ids: [ 9799 ] },
      { slug: "buddy-cop", label: "Buddy cop", group: "Genre style", keyword_ids: [ 167316 ] },
      { slug: "musicals", label: "Musicals", group: "Genre style", keyword_ids: [ 4344 ] },
      { slug: "sports", label: "Sports", group: "Genre style", keyword_ids: [ 6075 ] },
      { slug: "dystopia", label: "Dystopia", group: "Genre style", keyword_ids: [ 4565 ] },
      { slug: "post-apocalyptic", label: "Post-apocalyptic", group: "Genre style", keyword_ids: [ 4458, 359337 ] },
      { slug: "space", label: "Space", group: "Genre style", keyword_ids: [ 9882, 3801, 161176 ] },
      { slug: "cyberpunk", label: "Cyberpunk", group: "Genre style", keyword_ids: [ 12190 ] },
      { slug: "period-dramas", label: "Period dramas", group: "Genre style", keyword_ids: [ 15060, 12995 ] },
      { slug: "stop-motion", label: "Stop motion", group: "Format", keyword_ids: [ 10121 ] },
      { slug: "adult-animation", label: "Adult animation", group: "Format", keyword_ids: [ 161919 ] },
      { slug: "anime", label: "Anime", group: "Format", keyword_ids: [ 210024 ] },
      { slug: "black-and-white", label: "Black and white", group: "Format", keyword_ids: [ 12999 ] },
      { slug: "silent-films", label: "Silent films", group: "Format", keyword_ids: [ 154802 ] },
      { slug: "independent-films", label: "Independent films", group: "Format", keyword_ids: [ 281237 ] },
      { slug: "christmas", label: "Christmas", group: "Holidays and seasons", keyword_ids: [ 207317 ] },
      { slug: "halloween", label: "Halloween", group: "Holidays and seasons", keyword_ids: [ 3335 ] },
      { slug: "thanksgiving", label: "Thanksgiving", group: "Holidays and seasons", keyword_ids: [ 4543 ] },
      { slug: "small-towns", label: "Small towns", group: "Setting", keyword_ids: [ 1415 ] },
      { slug: "high-school", label: "High school", group: "Setting", keyword_ids: [ 6270 ] },
      { slug: "new-york-city", label: "New York City", group: "Setting", keyword_ids: [ 242 ] },
      { slug: "los-angeles", label: "Los Angeles", group: "Setting", keyword_ids: [ 12670 ] },
      { slug: "london", label: "London", group: "Setting", keyword_ids: [ 212 ] },
      { slug: "paris", label: "Paris", group: "Setting", keyword_ids: [ 90 ] },
      { slug: "world-war-ii", label: "World War II", group: "Setting", keyword_ids: [ 1956 ] },
      { slug: "the-1980s", label: "The 1980s", group: "Setting", keyword_ids: [ 208289 ] },
      { slug: "the-1960s", label: "The 1960s", group: "Setting", keyword_ids: [ 208992 ] },
      { slug: "the-1970s", label: "The 1970s", group: "Setting", keyword_ids: [ 1228 ] }
    ].freeze

    def self.find_all(slugs)
      slugs = parse(slugs)
      slugs.filter_map { |slug| ALL.find { |tag| tag[:slug] == slug } }.first(MAX_SELECTED)
    end

    def self.keyword_query(slugs)
      tags = find_all(slugs)
      return if tags.empty?
      return tags.first[:keyword_ids].join("|") if tags.one?

      # TMDB doesn't support using AND (,) and OR (|) in the same keyword query, which means we can't do something like
      # "(123|456),789". So to avoid running and merging multiple queries in these scenarios (which could get messy and
      # would likely require reworking pagination), we just grab the first ID from each array. Alternatively we could
      # just restrict the user to filtering on only 1 tag at a time, but I consider this solution to be preferable.
      tags.map { |tag| tag[:keyword_ids].first }.join(",")
    end

    def self.parse(slugs)
      slugs = slugs.split(",") if slugs.is_a?(String)
      Array(slugs).map { |slug| slug.to_s.strip }.uniq
    end
    private_class_method :parse
  end
end
