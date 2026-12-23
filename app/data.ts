const FLOOR_DATA_CONST = [
  {
    person: "Zoey",
    category: "Laundry",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Rachel",
    category: "Fridge",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Gabe",
    category: "Junk drawer",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Josh",
    category: "Fast food chains",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Ellie",
    category: "Rom Coms",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Zoey",
    category: "Movies",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Andrea",
    category: "Disney characters",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Tanner",
    category: "Superheros",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Emma",
    category: "Taylor Swift Lyrics",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nolan",
    category: "States",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nic",
    category: "Kitchen gadgets",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Syd",
    category: "Famous people who died before turning 30",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Pat",
    category: "The Office",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "John",
    category: "Garage",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Rachel",
    category: "Holidays",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nic",
    category: "Fair foods",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Aimee",
    category: "Chicago tourist stuff",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Devin",
    category: "Pop divas",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "John",
    category: "Sports",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Ellie",
    category: "Books",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Beth",
    category: "Reality tv shows",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Joey",
    category: "MLB Teams",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Nolan",
    category: "Math",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Aimee",
    category: "Airport Codes",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Syd",
    category: "Dogs",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Beth",
    category: "Disney Channel Original Movies",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Josh",
    category: "Brand slogans",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Emma",
    category: "Horses",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Pat",
    category: "City Skylines",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Tanner",
    category: "Video Game Characters",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Andrea",
    category: "Broadway shows",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Frankie",
    category: "Harry Potter characters",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Gabe",
    category: "Comedians",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Frankie",
    category: "Amusement Parks",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Devin",
    category: "Spirit Halloween Catalogue",
    hasPlayed: false,
    isStillInTheGame: true,
  },
  {
    person: "Joey",
    category: "Pokemon",
    hasPlayed: false,
    isStillInTheGame: true,
  },
] as const;

export type GameDetails = {
  data: FloorData[];
};
type UsedCategories = (typeof FLOOR_DATA_CONST)[number]["category"];

type UnusedCategoriesFromConst = Exclude<Category, UsedCategories>;

export type Category =
  | "K-Pop Gen 5"
  | "K-Pop Gen 4"
  | "K-Pop Gen 3"
  | "Film Disney"
  | "Soundtrack Film"
  | "Jakarta Districts"
  | "Tebak Idol K-Pop Cowo"
  | "Tebak Idol K-Pop Cewe"
  | "Time Tables"
  | "Pokemon"
  | "Fruits"
  | "Broadway shows"
  | "Disney characters"
  | "Kitchen gadgets"
  | "Junk drawer"
  | "Laundry"
  | "Pop divas"
  | "Chicago tourist stuff"
  | "Board games"
  | "States"
  | "Harry Potter characters"
  | "Spirit Halloween Catalogue"
  | "Superheros"
  | "Video Game Characters"
  | "City Skylines"
  | "Movies"
  | "Books"
  | "Disney Channel Original Movies"
  | "Airport Codes"
  | "Brand slogans"
  | "Taylor Swift Lyrics"
  | "Guess That Sinetron!"
  | "Hipdut Hits!"
  | "Anime Openings"
  | "Disney Channel Hits"
  | "Wedding Songs"
  | "Sinetron OST"
  | "Indonesian Indie"
  | "K-Pop Hits"
  | "Lagu Galau"
  | "Finish That WhatsApp Sticker!"
  | "Name That Gen Z Star!"
  | "Pop Music: Guess the Artist"
  | "Taylor Swift: Complete the Song Title"
  | "Reality tv shows"
  | "The Office"
  | "Thanksgiving"
  | "Dogs"
  | "Horses"
  | "Rom Coms"
  | "Amusement Parks"
  | "Comedians"
  | "Fair foods"
  | "Famous people who died before turning 30"
  | "Fast food chains"
  | "Fridge"
  | "Garage"
  | "Holidays"
  | "MLB Teams"
  | "NBA Teams"
  | "NFL Teams"
  | "NHL Teams"
  | "Sports"
  | "Valorant"
  | "Anime"
  | "Minecraft"
  | "EU Flags"
  // | "Chilis" // unused for now
  | "Math"
  | "Apps"
  | "Pool Equipment"
  | "Video Games"
  | "Tebak Lagu"
  | "Top Hits All Time"
  | "Top K-Pop All Time"
  | "Top Rock All Time"
  | "Top 50 Global Hits"
  | "X-BLEND #10"
  ;

/**
 * Anything the game will accept as a category key.
 *
 * The curated categories in this file are a closed union, which is what keeps
 * `CATEGORY_METADATA` exhaustive and gives contributors autocomplete. Community
 * categories only exist at runtime, so the game itself has to key off a plain
 * string. `string & {}` keeps the literal suggestions in editors while still
 * accepting a `community:<id>` key.
 *
 * Resolve one of these into something renderable with `resolveCategory` in
 * `app/categories/registry.ts` -- never index `CATEGORY_METADATA` directly.
 */
export type CategoryId = Category | (string & {});

export interface FloorData {
  playerId?: string;
  person: string;
  category: CategoryId;
  hasPlayed: boolean;
  isStillInTheGame: boolean;
}

const EuropeanFlagsCategory: CategoryMetadata = {
  name: "European Flags",
  folder: "european-flags",
  examples: [
    {
      name: "Germany",
      image: "germany.jpg",
      alternatives: [],
    },
    {
      name: "Netherlands",
      image: "netherlands.jpg",
      alternatives: [],
    },
    {
      name: "Denmark",
      image: "denmark.jpg",
      alternatives: [],
    },
    {
      name: "Ireland",
      image: "ireland.jpg",
      alternatives: [],
    },
    {
      name: "Austria",
      image: "austria.jpg",
      alternatives: [],
    },
    {
      name: "Ukraine",
      image: "ukraine.jpg",
      alternatives: [],
    },
    {
      name: "France",
      image: "france.jpg",
      alternatives: [],
    },
    {
      name: "Switzerland",
      image: "switzerland.jpg",
      alternatives: [],
    },
    {
      name: "Greece",
      image: "greece.jpg",
      alternatives: [],
    },
    {
      name: "Poland",
      image: "poland.jpg",
      alternatives: [],
    },
    {
      name: "Spain",
      image: "spain.jpg",
      alternatives: [],
    },
    {
      name: "Italy",
      image: "italy.jpg",
      alternatives: [],
    },
    {
      name: "Portugal",
      image: "portugal.jpg",
      alternatives: [],
    },
    {
      name: "Norway",
      image: "norway.jpg",
      alternatives: [],
    },
    {
      name: "Finland",
      image: "finland.jpg",
      alternatives: [],
    },
    {
      name: "United Kingdom",
      image: "united-kingdom.jpg",
      alternatives: [],
    },
    {
      name: "Belgium",
      image: "belgium.jpg",
      alternatives: [],
    },
    {
      name: "Russia",
      image: "russia.jpg",
      alternatives: [],
    },
    {
      name: "Sweden",
      image: "sweden.jpg",
      alternatives: [],
    },
    {
      name: "Turkey",
      image: "turkey.jpg",
      alternatives: [],
    },
    {
      name: "Slovakia",
      image: "slovakia.jpg",
      alternatives: [],
    },
    {
      name: "Estonia",
      image: "estonia.jpg",
      alternatives: [],
    },
    {
      name: "Slovenia",
      image: "slovenia.jpg",
      alternatives: [],
    },
    {
      name: "Cyprus",
      image: "cyprus.jpg",
      alternatives: [],
    },
    {
      name: "Luxembourg",
      image: "luxembourg.jpg",
      alternatives: [],
    },
    {
      name: "Latvia",
      image: "latvia.jpg",
      alternatives: [],
    },
    {
      name: "Lithuania",
      image: "lithuania.jpg",
      alternatives: [],
    },
    {
      name: "Romania",
      image: "romania.jpg",
      alternatives: [],
    },
    {
      name: "Malta",
      image: "malta.jpg",
      alternatives: [],
    },
    {
      name: "Iceland",
      image: "iceland.jpg",
      alternatives: [],
    },
    {
      name: "Bulgaria",
      image: "bulgaria.jpg",
      alternatives: [],
    },
    {
      name: "Serbia",
      image: "serbia.jpg",
      alternatives: [],
    },
    {
      name: "Monaco",
      image: "monaco.jpg",
      alternatives: [],
    },
    {
      name: "Hungary",
      image: "hungary.jpg",
      alternatives: [],
    },
    {
      name: "Czech Republic",
      image: "czech-republic.jpg",
      alternatives: ["Czechia"],
    },
    {
      name: "Croatia",
      image: "croatia.jpg",
      alternatives: [],
    },
    {
      name: "San Marino",
      image: "san-marino.jpg",
      alternatives: [],
    },
    {
      name: "Montenegro",
      image: "montenegro.jpg",
      alternatives: [],
    },
    {
      name: "Vatican City",
      image: "vatican-city.jpg",
      alternatives: [],
    },
    {
      name: "Georgia",
      image: "georgia.jpg",
      alternatives: [],
    },
    {
      name: "Albania",
      image: "albania.jpg",
      alternatives: [],
    },
    {
      name: "Kazakhstan",
      image: "kazakhstan.jpg",
      alternatives: [],
    },
    {
      name: "Kosovo",
      image: "kosovo.jpg",
      alternatives: [],
    },
    {
      name: "Liechtenstein",
      image: "liechtenstein.jpg",
      alternatives: [],
    },
    {
      name: "North Macedonia",
      image: "north-macedonia.jpg",
      alternatives: [],
    },
    {
      name: "Andorra",
      image: "andorra.jpg",
      alternatives: [],
    },
    {
      name: "Bosnia and Herzegovina",
      image: "bosnia-and-herzegovina.jpg",
      alternatives: ["Bosnia"],
    },
    {
      name: "Belarus",
      image: "belarus.jpg",
      alternatives: [],
    },
    {
      name: "Armenia",
      image: "armenia.jpg",
      alternatives: [],
    },
    {
      name: "Azerbaijan",
      image: "azerbaijan.jpg",
      alternatives: [],
    },
    {
      name: "Moldova",
      image: "moldova.jpg",
      alternatives: [],
    },
  ],
};

const MinecraftCategory: CategoryMetadata = {
  name: "Minecraft",
  folder: "minecraft",
  examples: [
    {
      name: "Village",
      image: "village.jpg",
      alternatives: [],
    },
    {
      name: "Zombie",
      image: "zombie.jpg",
      alternatives: [],
    },
    {
      name: "Enderman",
      image: "enderman.jpg",
      alternatives: [],
    },
    {
      name: "Skeleton",
      image: "skeleton.jpg",
      alternatives: [],
    },
    {
      name: "Enchanting Table",
      image: "enchanting-table.jpg",
      alternatives: [],
    },
    {
      name: "Jungle",
      image: "jungle.jpg",
      alternatives: [],
    },
    {
      name: "Alex",
      image: "alex.jpg",
      alternatives: [],
    },
    {
      name: "Brewing Stand",
      image: "brewing-stand.jpg",
      alternatives: [],
    },
    {
      name: "Steve",
      image: "steve.jpg",
      alternatives: [],
    },
    {
      name: "Cave Spider",
      image: "cave-spider.jpg",
      alternatives: [],
    },
    {
      name: "Plains",
      image: "plains.jpg",
      alternatives: [],
    },
    {
      name: "Creeper",
      image: "creeper.jpg",
      alternatives: [],
    },
    {
      name: "Redstone Comparator",
      image: "redstone-comparator.jpg",
      alternatives: ["Comparator"],
    },
    {
      name: "Eye of Ender",
      image: "eye-of-ender.jpg",
      alternatives: [],
    },
    {
      name: "Cherry Grove",
      image: "cherry-grove.jpg",
      alternatives: ["Cherry Blossom"],
    },
    {
      name: "Axolotl",
      image: "axolotl.jpg",
      alternatives: [],
    },
    {
      name: "Elytra",
      image: "elytra.jpg",
      alternatives: [],
    },
    {
      name: "Wither",
      image: "wither.jpg",
      alternatives: [],
    },
    {
      name: "Shipwreck",
      image: "shipwreck.jpg",
      alternatives: [],
    },
    {
      name: "Warden",
      image: "warden.jpg",
      alternatives: [],
    },
    {
      name: "Ruined Portal",
      image: "ruined-portal.jpg",
      alternatives: [],
    },
    {
      name: "Blaze",
      image: "blaze.jpg",
      alternatives: [],
    },
    {
      name: "Desert Temple",
      image: "desert-temple.jpg",
      alternatives: [],
    },
    {
      name: "ocelot",
      image: "ocelot.jpg",
      alternatives: [],
    },
    {
      name: "Ender Dragon",
      image: "ender-dragon.jpg",
      alternatives: ["Enderdragon"],
    },
    {
      name: "Dried Ghast",
      image: "dried-ghast.jpg",
      alternatives: [],
    },
    {
      name: "Taiga",
      image: "taiga.jpg",
      alternatives: [],
    },
    {
      name: "Badlands",
      image: "badlands.jpg",
      alternatives: ["Mesa Biome"],
    },
    {
      name: "Iron Golem",
      image: "iron-golem.jpg",
      alternatives: [],
    },
    {
      name: "Nether Wastes",
      image: "nether-wastes.jpg",
      alternatives: ["Nether"],
    },
    {
      name: "Deep Dark",
      image: "deep-dark.jpg",
      alternatives: [],
    },
    {
      name: "The End",
      image: "the-end.jpg",
      alternatives: [],
    },
    {
      name: "Ancient City",
      image: "ancient-city.jpg",
      alternatives: [],
    },
    {
      name: "Mangrove Swamp",
      image: "mangrove-swamp.jpg",
      alternatives: ["Mangrove"],
    },
    {
      name: "Lush Caves",
      image: "lush-caves.jpg",
      alternatives: [],
    },
    {
      name: "Woodland Mansion",
      image: "woodland-mansion.jpg",
      alternatives: [],
    },
    {
      name: "Mushroom Fields",
      image: "mushroom-fields.jpg",
      alternatives: ["Mushroom Islands"],
    },
    {
      name: "Warped Forest",
      image: "warped-forest.jpg",
      alternatives: [],
    },
    {
      name: "Ocean Monument",
      image: "ocean-monument.jpg",
      alternatives: [],
    },
    {
      name: "Beacon",
      image: "beacon.jpg",
      alternatives: [],
    },
    {
      name: "Pillager",
      image: "pillager.jpg",
      alternatives: [],
    },
    {
      name: "Stronghold",
      image: "stronghold.jpg",
      alternatives: [],
    },
  ],
};

const AnimeCategory: CategoryMetadata = {
  name: "Anime",
  folder: "anime",
  examples: [
    {
      name: "Naruto",
      image: "naruto.jpg",
      alternatives: [],
    },
    {
      name: "One Piece",
      image: "one-piece.jpg",
      alternatives: [],
    },
    {
      name: "Attack on Titan",
      image: "attack-on-titan.jpg",
      alternatives: ["AoT", "Shingeki no Kyojin"],
    },
    {
      name: "Frieren",
      image: "frieren.jpg",
      alternatives: [],
    },
    {
      name: "Yuri!!! on ICE",
      image: "yuri-on-ice.jpg",
      alternatives: [],
    },
    {
      name: "Death Note",
      image: "death-note.jpg",
      alternatives: [],
    },
        {
      name: "Chainsaw Man",
      image: "chainsaw-man.jpg",
      alternatives: [],
    },
    {
      name: "Dragon Ball Z",
      image: "dragon-ball-z.jpg",
      alternatives: ["DBZ"],
    },
    {
      name: "Demon Slayer",
      image: "demon-slayer.jpg",
      alternatives: ["Kimetsu no Yaiba"],
    },
    {
      name: "My Hero Academia",
      image: "my-hero-academia.jpg",
      alternatives: [],
    },
    {
      name: "Jujutsu Kaisen",
      image: "jujutsu-kaisen.jpg",
      alternatives: ["JJK"],
    },
    {
      name: "Fullmetal Alchemist: Brotherhood",
      image: "fullmetal-alchemist-brotherhood.jpg",
      alternatives: ["FMAB", "FMA Brotherhood"],
    },
    {
      name: "Sword Art Online",
      image: "sword-art-online.jpg",
      alternatives: ["SAO"],
    },
    {
      name: "Tokyo Ghoul",
      image: "tokyo-ghoul.jpg",
      alternatives: [],
    },
    {
      name: "Hunter x Hunter",
      image: "hunter-x-hunter.jpg",
      alternatives: ["HxH"],
    },
    {
      name: "One Punch Man",
      image: "one-punch-man.jpg",
      alternatives: [],
    },
    {
      name: "Cowboy Bebop",
      image: "cowboy-bebop.jpg",
      alternatives: [],
    },
    {
      name: "Your Name",
      image: "your-name.jpg",
      alternatives: ["Kimi no Na wa"],
    },
    {
      name: "Neon Genesis Evangelion",
      image: "neon-genesis-evangelion.jpg",
      alternatives: ["Evangelion", "NGE"],
    },
    {
      name: "My Neighbor Totoro",
      image: "my-neighbor-totoro.jpg",
      alternatives: ["Totoro"],
    },
    {
      name: "Spy x Family",
      image: "spy-x-family.jpg",
      alternatives: [],
    },
    {
      name: "Haikyuu!!",
      image: "haikyuu.jpg",
      alternatives: [],
    },
    {
      name: "Mob Psycho 100",
      image: "mob-psycho-100.jpg",
      alternatives: [],
    },
    {
      name: "Fairy Tail",
      image: "fairy-tail.jpg",
      alternatives: [],
    },
    {
      name: "Steins;Gate",
      image: "steins-gate.jpg",
      alternatives: [],
    },
    {
      name: "Re:Zero",
      image: "rezero.jpg",
      alternatives: ["Re Zero"],
    },
    {
      name: "Violet Evergarden",
      image: "violet-evergarden.jpg",
      alternatives: [],
    },
    {
      name: "JoJo's Bizarre Adventure",
      image: "jojos-bizarre-adventure.jpg",
      alternatives: ["JoJo"],
    },
    {
      name: "The Promised Neverland",
      image: "the-promised-neverland.jpg",
      alternatives: [],
    },
    {
      name: "Assassination Classroom",
      image: "assassination-classroom.jpg",
      alternatives: [],
    },
    {
      name: "Puella Magi Madoka Magica",
      image: "puella-magi-madoka-magica.jpg",
      alternatives: ["Madoka Magica"],
    },
    {
      name: "Black Butler",
      image: "black-butler.jpg",
      alternatives: [],
    },
    {
      name: "Made in Abyss",
      image: "made-in-abyss.jpg",
      alternatives: [],
    },
    {
      name: "Parasyte",
      image: "parasyte.jpg",
      alternatives: [],
    },
    {
      name: "Fate/Zero",
      image: "fate-zero.jpg",
      alternatives: ["Fate"],
    },
    {
      name: "Mashle: Magic and Muscles",
      image: "mashle.jpg",
      alternatives: ["Mashle"],
    },
  ],
};

export const FLOOR_DATA: FloorData[] =
  FLOOR_DATA_CONST as unknown as FloorData[];

export type FloorPieces = Record<number, FloorData>;

export type ImageExample = {
  name: string;
  image: string;
  alternatives: string[];
};

export type TextExample = {
  name: string;
  text: string;
  alternatives: string[];
};

/**
 * A song to guess from a 30-second preview. `name` is the answer; whether the
 * artist also counts is up to whoever writes the category -- put it in
 * `alternatives` if it should.
 *
 * Previews come from the iTunes Search API. `itunesId` is the durable
 * reference: preview URLs are stable in practice but not guaranteed, and the
 * id is enough to look a fresh one up.
 */
export type AudioExample = {
  name: string;
  artist: string;
  audio: {
    itunesId: number;
    previewUrl: string;
    artworkUrl?: string;
    /** Seconds into the preview to start from, to skip a quiet intro. */
    start?: number;
  };
  alternatives: string[];
};

type CategoryMetadata = {
  name: string;
  folder: string;
  examples: ImageExample[] | TextExample[] | AudioExample[];
};

/**
 * Built from the artists in a group Spotify Blend: one or two well-known songs
 * per artist rather than the Blend's exact tracklist, so the room has a fair
 * shot at each one.
 */
const XBlend10Category: CategoryMetadata = {
  name: "X-BLEND #10",
  folder: "x-blend-10",
  examples: [
    {
      name: "Cobra",
      artist: "Geese",
      audio: {
        itunesId: 1818548783,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/7a/68/877a68c8-41e7-bafb-451e-fb84456c75ea/mzaf_3789148779264821860.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0b/b8/f1/0bb8f1d7-1df0-20c0-9539-51d08058eeb1/5400863191436_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Sultans of Swing",
      artist: "Dire Straits",
      audio: {
        itunesId: 1440801919,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/97/ac/b697ac92-6cf1-19a4-803c-efe05b04dcd9/mzaf_3948405866313408921.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/67/6d/fb/676dfbc7-b763-582b-f60b-dab170b3c75e/06UMGIM60282.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Here I Go Again",
      artist: "Whitesnake",
      audio: {
        itunesId: 1862650143,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/f7/d0/d3f7d036-6f8e-7f78-6354-572d3d0c23b6/mzaf_7573213827959394846.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/79/30/5f/79305ffb-2537-9cbf-e3ad-bbaaa9ab104f/24CRGIM42884.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Is This Love",
      artist: "Whitesnake",
      audio: {
        itunesId: 1862662879,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/cd/52/c3cd52f4-aad6-ae02-5908-e2b086ad28fb/mzaf_8897491195077312704.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/67/dd/b067dd4b-7aca-9538-5034-62bafa832300/24CRGIM47909.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Just Give Me a Reason",
      artist: "P!nk ft. Nate Ruess",
      audio: {
        itunesId: 576949282,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/4b/b3/a24bb325-783e-2875-9890-0c875c00376d/mzaf_5446855652237803273.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/de/d4/f4/ded4f4be-a037-557e-e2ac-866455e6b268/886443736474.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "So What",
      artist: "P!nk",
      audio: {
        itunesId: 458933328,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/c4/60/cc/c460cc1d-1629-a6ca-b10c-75c73495d5b9/mzaf_799448943451194083.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/0d/6d/9c/mzi.igvsackv.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "good 4 u",
      artist: "Olivia Rodrigo",
      audio: {
        itunesId: 1560735856,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a4/eb/3a/a4eb3aeb-eb1f-c382-0aec-ff4eafc34e9e/mzaf_238907262667616343.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/02/ed/8c/02ed8cab-c089-2fdd-7ce6-ab334a9a4e19/21UMGIM26093.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Good for You"],
    },
    {
      name: "vampire",
      artist: "Olivia Rodrigo",
      audio: {
        itunesId: 1694768031,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/2f/a6/702fa6b5-946c-7a8e-2dba-03de25c732d3/mzaf_12764345117177639836.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9e/0d/17/9e0d17e0-c068-fbd9-fd85-610cc87c86aa/23UMGIM71511.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Do I Wanna Know?",
      artist: "Arctic Monkeys",
      audio: {
        itunesId: 663097965,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/cb/ba/71cbbaa1-016b-0e73-dfc2-9f4ede9ddfc0/mzaf_16266777024198047150.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/69/9c/b5/699cb5d6-115c-ff73-9d26-e57ea4350d72/887828031795.png/600x600bb.jpg",
      },
      alternatives: ["Do I Want to Know"],
    },
    {
      name: "505",
      artist: "Arctic Monkeys",
      audio: {
        itunesId: 251127052,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/69/9b/e5699b1f-19bb-1e1b-ccd7-f8e5113edd5a/mzaf_11259426210084492241.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1f/46/84/1f468438-c8ff-6c7c-d790-7d9ad31a55b6/dj.ofwxjvjm.jpg/600x600bb.jpg",
      },
      alternatives: ["Five Oh Five"],
    },
    {
      name: "Welcome to the Black Parade",
      artist: "My Chemical Romance",
      audio: {
        itunesId: 355446165,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ba/83/92/ba8392e0-889c-dddc-54a5-4ec31dbcf1e4/mzaf_9444494276917268409.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c8/77/b6/c877b67f-969d-2ce2-5e4f-77a13595ba26/mzi.rksqjkbb.jpg/600x600bb.jpg",
      },
      alternatives: ["The Black Parade"],
    },
    {
      name: "So Sick",
      artist: "Ne-Yo",
      audio: {
        itunesId: 1440783502,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/49/c4/f6/49c4f6d2-dd60-d191-dfc9-e9e35c53fbbe/mzaf_9590657713580154224.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/37/c5/f137c5cc-c6c0-cdf3-909f-6800c3e4e31c/06UMGIM17731.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Yomigaeri",
      artist: "OddRe:",
      audio: {
        itunesId: 6794985302,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f3/2c/e7/f32ce7bb-8227-3d4e-ef30-53632812bbbc/mzaf_9094937201386834227.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ea/e4/72/eae4722e-d364-9ee8-0f7c-178d5c381fb5/28326.jpg/600x600bb.jpg",
      },
      alternatives: ["黄泉還"],
    },
    {
      name: "The Hand",
      artist: "Annabelle Dinda",
      audio: {
        itunesId: 1872197992,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b4/04/54/b40454b9-e3a4-d181-6701-f4ebfb4abb27/mzaf_13073236601971138277.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/da/b6/12/dab612ed-726a-5377-daba-08256102c70c/820200014689.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "7 rings",
      artist: "Ariana Grande",
      audio: {
        itunesId: 1450334168,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/c8/f3/d5c8f31b-1c8f-93ed-e78b-8c0bce3e8b66/mzaf_14456154925680073521.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/69/07/bb6907de-8ad4-970b-3311-121320e1bf9c/19UMGIM03691.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Seven Rings"],
    },
    {
      name: "thank u, next",
      artist: "Ariana Grande",
      audio: {
        itunesId: 1450334169,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/96/16/8996169e-2309-a298-f6f0-e7c52fe8e176/mzaf_590631660224715451.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/69/07/bb6907de-8ad4-970b-3311-121320e1bf9c/19UMGIM03691.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Thank You Next"],
    },
    {
      name: "Lilith",
      artist: "Saint Avangeline",
      audio: {
        itunesId: 1760057086,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/40/b7/5b40b744-accb-f5c1-5265-e489befee38b/mzaf_13857984546130334734.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d8/43/eb/d843eb9d-b64b-8f67-eec3-a60d32f173c9/345015.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Januari",
      artist: "Glenn Fredly",
      audio: {
        itunesId: 326412687,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/d8/8f/efd88fba-76c6-5c78-e78e-7852446ccef9/mzaf_14465279309966102367.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/f9/7f/27/mzi.plwnjxix.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Last Nite",
      artist: "The Strokes",
      audio: {
        itunesId: 269080590,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/44/71/54447120-b23c-5e9b-197b-9a7fe39441bf/mzaf_7501543230215004927.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cf/18/7b/cf187bcd-029d-5167-bab6-87219f32d95a/078636804521.jpg/600x600bb.jpg",
      },
      alternatives: ["Last Night"],
    },
    {
      name: "Reptilia",
      artist: "The Strokes",
      audio: {
        itunesId: 302987569,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/1c/f2/821cf232-955e-ace3-b24e-9e944f0d000b/mzaf_13672834633152538860.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f7/e9/2a/f7e92a48-0e20-8286-bbbf-80bd85fbb1af/mzi.gcledsjj.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Unmei no Kimi",
      artist: "Mega Shinnosuke",
      audio: {
        itunesId: 6783704602,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/83/a5/31/83a53135-ccfd-5461-b6e6-0a797d0baccb/mzaf_1960471568513967421.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a3/61/6e/a3616ef1-39dd-326e-7715-569ab8e51138/26UMGIM70378.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["運命の君"],
    },
    {
      name: "Chest Pain (I Love)",
      artist: "Malcolm Todd",
      audio: {
        itunesId: 1782985658,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/62/3b/db623b7b-603a-3c32-d6f5-6f983a3d0e67/mzaf_1822567961644776851.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/63/2b/b7/632bb74c-3ffc-a28c-a4d8-808596535936/196872707434.jpg/600x600bb.jpg",
      },
      alternatives: ["Chest Pain"],
    },
    {
      name: "Yeah!",
      artist: "Usher ft. Lil Jon & Ludacris",
      audio: {
        itunesId: 386153478,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/52/3c/94523c88-f5f9-16f4-dbd7-f284ca168048/mzaf_7184891920196479048.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/02/c6/e1/02c6e1cd-8d57-97b4-6ef1-77d2be004509/mzi.sjrqsmrq.jpg/600x600bb.jpg",
      },
      alternatives: ["Yeah"],
    },
    {
      name: "Burn",
      artist: "Usher",
      audio: {
        itunesId: 298474666,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cf/d1/c0/cfd1c0d1-f28c-c26c-e1e2-6d8a52213635/mzaf_13754538703069821582.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music5/v4/17/04/9d/17049da7-165c-5709-fbbf-82d1146d0dcd/dj.sbmmzrsv.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Purple Rain",
      artist: "Prince",
      audio: {
        itunesId: 1746833484,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/09/30/1109307b-cdbd-20b1-aebc-c39c632a73a4/mzaf_11384520489297938238.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/00/17/f2/0017f24f-e580-b77a-71a8-1bc7b75881bf/603497822065.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Kiss",
      artist: "Prince",
      audio: {
        itunesId: 260336471,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/da/48/98/da48985c-a43a-df20-e795-3a9c8dd193bb/mzaf_13129356430453756419.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a7/04/dc/a704dce9-7671-9f42-4584-57bb7f822530/075992539562.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Tears of Gold",
      artist: "Faouzia",
      audio: {
        itunesId: 6846210107,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/84/d7/89/84d7899b-666c-b84e-6a78-44d296587e64/mzaf_2737439472025419846.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d0/27/89/d02789ce-3bf8-ef9e-48d6-ba88cefe5705/603497797479.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Girl I'm Gonna Miss You",
      artist: "Milli Vanilli",
      audio: {
        itunesId: 675787338,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/99/fc/2d/99fc2dcd-e69c-996f-f6a5-f75dccc0da23/mzaf_18000347188296040485.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/9a/0f/b6/9a0fb6ca-9054-54fb-405c-aab4fc36668a/886444048699.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Jikalau Kau Cinta",
      artist: "Judika",
      audio: {
        itunesId: 1223145657,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/94/48/78/9448780e-c3ec-4394-d713-eac26badb6c0/mzaf_17309198304199310300.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/d2/70/5d/d2705d15-5a59-a86c-acec-41bcac7fc086/886446418230.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "dizzy",
      artist: "no na",
      audio: {
        itunesId: 6794467572,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/d9/ce/d2d9ce6e-9ce8-d687-93e5-8d946997fdf6/mzaf_12863030444188198880.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/01/c0/5e/01c05e0f-37a6-4b5f-cb64-d58a35b6ede0/885288148497.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Monokrom",
      artist: "Tulus",
      audio: {
        itunesId: 1137907946,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/7b/00/f07b00d4-cea0-79f0-3062-7e2b2d2d274a/mzaf_7698224852945153762.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music18/v4/d1/8f/41/d18f41cf-45e4-39f4-4d10-0a0af01f7eb7/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Poppies Lane Memory",
      artist: "Slank",
      audio: {
        itunesId: 1550371935,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/7f/04/fd7f0426-8d2f-3d2c-e7e8-7fa4edc21dd6/mzaf_6398847935534316761.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c8/21/e3/c821e36a-11cb-a7f2-8764-6d4dc93e9e8f/190295109363.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Eiyuu",
      artist: "doa",
      audio: {
        itunesId: 74567253,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/5b/85/985b8583-621c-c178-f9a9-5d2488a6a530/mzaf_13508839012597488308.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/89/5f/7b/895f7bcd-2144-78b5-71c4-58729267ef3e/GZCA-5063.jpg/600x600bb.jpg",
      },
      alternatives: ["英雄"],
    },
    {
      name: "Lantas",
      artist: "Juicy Luicy",
      audio: {
        itunesId: 1535258893,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/b6/1a/a8b61ab7-c3ce-332d-4d27-20fde6419db4/mzaf_2817870467183782399.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/50/d8/9c/50d89c7d-3083-cbfa-6b4b-f783c9556d7d/192641578595_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Now I Know",
      artist: "Kaleb J",
      audio: {
        itunesId: 1556201794,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/6d/58/746d5847-8951-7f9c-9c60-5297bf9fbd6d/mzaf_6778382365731217140.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/37/20/05/37200591-8bef-b39b-73b5-6fd998329c79/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "In Waves",
      artist: "Trivium",
      audio: {
        itunesId: 446308614,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/6d/cd/f66dcdba-6e8a-8727-4e17-e98cfeb0c1ef/mzaf_284052389565599498.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f4/ca/ee/f4caee15-b544-9a61-c7b0-6db9bc9ecbb2/mzi.coziwuod.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Yang Terdalam",
      artist: "NOAH",
      audio: {
        itunesId: 1775178094,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/32/5c/f6/325cf6fc-3797-2404-b093-a423e3b38cdb/mzaf_5830570881659468867.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/eb/cc/93/ebcc932b-d78c-b648-57a3-39accc9897d8/24UMGIM29218.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "I Really Want to Stay at Your House",
      artist: "Rosa Walton & Hallie Coggins",
      audio: {
        itunesId: 1540793097,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/34/56/4134564c-7b29-3107-55d8-9efe67b3d305/mzaf_6935030530292179362.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/1b/41/2b/1b412bef-ba81-3173-6d26-41128c0f366c/780163581720.jpg/600x600bb.jpg",
      },
      alternatives: ["Cyberpunk"],
    },
    {
      name: "Roar",
      artist: "Katy Perry",
      audio: {
        itunesId: 1440818897,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/21/a8/76/21a87607-1fe3-2bd2-753c-0b4b73c22b90/mzaf_9666996724668759977.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/36/21/81/36218129-51b4-df22-cafb-8e9503b53147/13UAAIM70445.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Dark Horse",
      artist: "Katy Perry ft. Juicy J",
      audio: {
        itunesId: 1440871474,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/e3/1b/40e31b6c-cd87-65f2-1e3b-1e3b3e309cee/mzaf_13817266177057732407.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b4/d0/9a/b4d09a1e-c7f1-de72-bab3-ff2b2be3981b/13UAAIM70445.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Gnarly",
      artist: "KATSEYE",
      audio: {
        itunesId: 1809020562,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/48/2a/98482a09-b6ca-f9cc-6f16-c8c2233cf993/mzaf_4773073689278435283.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e3/1c/8f/e31c8fb1-3450-1959-412d-7874e4465c6c/25UMGIM37397.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Main Hati",
      artist: "Andra and The Backbone",
      audio: {
        itunesId: 1566327371,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/b3/45/56b3457d-289a-2c06-7322-8caeb2579e03/mzaf_17914744465497219111.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f3/86/8f/f3868f33-2179-fdcd-4925-6349bf02f91c/190296749278.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Baby",
      artist: "Justin Bieber ft. Ludacris",
      audio: {
        itunesId: 1440803930,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/90/6d/bf/906dbf4c-57dc-ddf3-1607-4cd0ada5604f/mzaf_2089265727851654920.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/79/76/c7/7976c73b-ba8e-c97f-2c49-0a7534b8c580/10UMGIM06203.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "ILYSB",
      artist: "LANY",
      audio: {
        itunesId: 1444896619,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fb/0b/7a/fb0b7a75-51da-2c52-70b1-f4dac35f7f11/mzaf_10756947953334749551.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d6/d8/0f/d6d80fbc-c06b-0e29-8495-529f8ebdcc53/00602547731050.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["I Love You So Bad"],
    },
    {
      name: "Every Summertime",
      artist: "NIKI",
      audio: {
        itunesId: 1580491233,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/03/d0/7d03d033-6695-f88e-c1ac-07570b266838/mzaf_17862565613249948966.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/29/27/e8/2927e862-c4cd-98d2-df33-49e44b2598ab/21UMGIM79976.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Strange Is the Song in Our Conversation",
      artist: "Monkey to Millionaire ft. Marsha Suryawinata",
      audio: {
        itunesId: 1701800103,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1c/74/1f/1c741f62-9c44-f28a-41c4-5e42b586d9dc/mzaf_3101548290470761844.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a0/1b/2e/a01b2ebb-87c4-0ea5-2c36-f214c7ec7396/5021732159571.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "YOUTH",
      artist: "Troye Sivan",
      audio: {
        itunesId: 1876132247,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/8e/17/1d8e17fd-f43f-7c98-529d-c66118c4e92e/mzaf_9410604939086109450.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/b4/37/e3b437a6-5b47-e024-99a8-d6df655b35b2/26UMGIM16948.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Katakan Saja",
      artist: "Adikara",
      audio: {
        itunesId: 1728798555,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/00/57/ce/0057cef6-4ea4-3a66-392a-9015533e8066/mzaf_1064248701772965682.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/24/c6/c6/24c6c6a4-0a66-a831-4a9c-5fe6b6a32348/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Rindu Sendiri",
      artist: "Iqbaal Ramadhan",
      audio: {
        itunesId: 1335917971,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b0/1e/ea/b01eea64-ac94-83bd-3bea-0070dc1aa6ab/mzaf_9524198385691278385.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ea/51/fc/ea51fc55-8a8f-36c8-56a4-95a22c7d77f3/RINDU_SENDIRI_copy.jpg/600x600bb.jpg",
      },
      alternatives: ["Dilan 1990"],
    },
    {
      name: "penjaga hati",
      artist: "Nadhif Basalamah",
      audio: {
        itunesId: 1693108606,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e6/ca/05/e6ca05ae-a625-bc25-c579-d85d663a9e32/mzaf_12102823507856840081.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/81/07/bf/8107bf80-0d4e-8f5c-9dfe-544dbf3f2dd9/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
  ],
};

/**
 * Fifty songs: Western pop and rock, K-pop, J-pop, and a handful of
 * Indonesian hits. Korean and Japanese titles are accepted alongside the
 * romanised ones.
 */
const Top50GlobalHitsCategory: CategoryMetadata = {
  name: "Top 50 Global Hits",
  folder: "top-50-global-hits",
  examples: [
    {
      name: "Old Town Road",
      artist: "Lil Nas X",
      audio: {
        itunesId: 1456313177,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/7d/fd/477dfdf3-9261-cb11-d14f-b7eb454d2c5d/mzaf_4800633009593423692.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/71/3f/d3/713fd3d1-7ffc-ba46-73bf-aa577309ca52/886447622827.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Levitating",
      artist: "Dua Lipa",
      audio: {
        itunesId: 1538003843,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/59/dc/4d/59dc4dda-93ff-8f1c-c536-f005f6ea6af5/mzaf_3066686759813252385.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6c/11/d6/6c11d681-aa3a-d59e-4c2e-f77e181026ab/190295092665.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Shake It Off",
      artist: "Taylor Swift",
      audio: {
        itunesId: 1445882199,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f7/18/af/f718afd0-1a4f-410d-bafa-809d548edb34/mzaf_10394250021096638941.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fe/57/5f/fe575f85-b843-e190-b043-2605d5f6ec59/14UMGIM34830.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Happy",
      artist: "Pharrell Williams",
      audio: {
        itunesId: 863835363,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/a0/19/eda019cf-2794-66d1-208d-2e2e74c26c3d/mzaf_16469762943852039623.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/ff/5e/76ff5ee0-7ab4-2ac2-2598-486a9ccc06e1/886444516877.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Call Me Maybe",
      artist: "Carly Rae Jepsen",
      audio: {
        itunesId: 1444320162,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/00/ad/d5/00add515-720e-9458-4138-e56fee88cce6/mzaf_7746672648460104523.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3c/95/7f/3c957f04-11e1-0fb2-5fab-05d36ec288cb/12UMGIM09183.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Counting Stars",
      artist: "OneRepublic",
      audio: {
        itunesId: 1440854049,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/44/68/b344687a-7f0c-73eb-fdc8-5518bca1eda7/mzaf_9999058544050658011.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c3/7a/b0/c37ab0a2-f319-cb7c-3790-0e39cd845776/14UMGIM12027.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Poker Face",
      artist: "Lady Gaga",
      audio: {
        itunesId: 1443286882,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/39/9c/27/399c27fd-c9c0-140b-b4b9-d49c84c38dde/mzaf_2602497394807148469.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/99/e6/b1/99e6b1e5-a246-913a-2df6-9f270c2eab10/10UMGIM12390.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Flowers",
      artist: "Miley Cyrus",
      audio: {
        itunesId: 1702906535,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c5/46/32/c546324e-d129-4630-45cd-78092836ce4f/mzaf_14963616412621662357.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c4/40/d8/c440d88a-2bcd-5d10-e814-e482271134f4/196871387361.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Mr. Brightside",
      artist: "The Killers",
      audio: {
        itunesId: 1526194192,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/17/4e/5b174e80-1047-7214-1077-d822ba1f9520/mzaf_5975692497663881329.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/1a/5a/071a5aee-6e42-060c-35b9-6a6e45b9ea59/06UMGIM10441.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Mr Brightside"],
    },
    {
      name: "Seven Nation Army",
      artist: "The White Stripes",
      audio: {
        itunesId: 1533513537,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/2d/58/fe2d587f-6344-3fb3-43f7-d318a6253dcc/mzaf_16825320951570507954.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/07/25/09/0725098a-09f4-f240-e551-94384a590371/886448799009.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Stay With Me",
      artist: "Sam Smith",
      audio: {
        itunesId: 1440814425,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/90/ef/d890ef3d-95b8-2224-5ff2-4ed56a359449/mzaf_8285804271834164275.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/80/74/b6/8074b6bc-387f-6cc9-5ede-92b76396ad5f/13UAEIM58958.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "As It Was",
      artist: "Harry Styles",
      audio: {
        itunesId: 1615585008,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/10/16/67101606-3869-ca44-6c03-e13d6322cb51/mzaf_1135399237022217274.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2a/19/fb/2a19fb85-2f70-9e44-f2a9-82abe679b88e/886449990061.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "drivers license",
      artist: "Olivia Rodrigo",
      audio: {
        itunesId: 1560735480,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/62/61/366261be-0996-d73d-de6f-03417867c800/mzaf_8201528327761821135.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/02/ed/8c/02ed8cab-c089-2fdd-7ce6-ab334a9a4e19/21UMGIM26093.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Driver's License"],
    },
    {
      name: "Sorry",
      artist: "Justin Bieber",
      audio: {
        itunesId: 1442692592,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/c2/7e/37c27e45-15f2-6794-8787-22b040cf37c9/mzaf_13588208665508255421.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/dd/28/22/dd282288-ad81-63ba-036e-1261596cd9c1/15UMGIM59416.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Firework",
      artist: "Katy Perry",
      audio: {
        itunesId: 716084636,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/1d/81/011d81db-504c-9e37-9cf9-310281b9301a/mzaf_7979324432520378010.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/31/57/b3/3157b3d9-6551-e44e-46c0-488686998a05/13UABIM58339.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Somebody That I Used to Know",
      artist: "Gotye ft. Kimbra",
      audio: {
        itunesId: 1440764677,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/31/5b/1f/315b1f83-77b5-9e43-e00e-8c5601abb59f/mzaf_3167206633193589804.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/3b/cd/e8/3bcde89b-b58c-12b3-2c54-6af84ddfbe8f/11UMGIM40069.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Let It Go",
      artist: "Idina Menzel",
      audio: {
        itunesId: 1440618281,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/5f/36/435f3609-ddd5-bc10-3dbb-ddf5872b93ce/mzaf_9461789858996596537.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4c/5d/31/4c5d3166-3a4b-fb3c-473e-1776ff947466/13DMGIM04437.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Frozen"],
    },
    {
      name: "Numb",
      artist: "Linkin Park",
      audio: {
        itunesId: 590423552,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1f/9d/28/1f9d2810-2ac3-efbd-ef02-623691ff9cd2/mzaf_17560018091772095942.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/13/44/05/134405bd-9e27-a678-8953-b5f724201f95/093624948988.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Believer",
      artist: "Imagine Dragons",
      audio: {
        itunesId: 1411628233,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/3f/36/c03f367a-b66b-fd0a-a54c-30f8250c4410/mzaf_12768434238801682952.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/7a/b8/117ab805-6811-8929-18b9-0fad7baf0c25/17UMGIM98210.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Cheap Thrills",
      artist: "Sia ft. Sean Paul",
      audio: {
        itunesId: 1082506273,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/f3/f8/86f3f89a-1d64-6178-826e-0f98e813e216/mzaf_15547448419187473148.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1f/60/44/1f604422-0062-b3c6-7e52-867f496619e8/886445739930.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Gangsta's Paradise",
      artist: "Coolio ft. L.V.",
      audio: {
        itunesId: 1604645502,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/91/8f/60/918f605a-f8a9-e976-f43a-1bb5f0a8199d/mzaf_11718273018999451377.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/92/f7/88/92f7884b-d115-5d5f-1eb5-85128af2d58f/081227882365.png/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Wannabe",
      artist: "Spice Girls",
      audio: {
        itunesId: 1582664367,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d9/07/de/d907de57-4278-6d01-bf79-12591cbc4b5f/mzaf_17810630535208521925.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/01/05/18/0105189c-9608-fb39-975c-a4dbc066da7e/21UMGIM57237.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Gangnam Style",
      artist: "PSY",
      audio: {
        itunesId: 1452862511,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7e/57/4f/7e574f27-ea0a-7512-e10a-603a2a0331fa/mzaf_8938211254903191199.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/96/6f/e4/966fe470-154e-8276-527d-094e84fcd3ea/12UMGIM50914.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["강남스타일"],
    },
    {
      name: "Dynamite",
      artist: "BTS",
      audio: {
        itunesId: 1596532400,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/a0/a6/a3a0a6b5-4715-b872-1aff-21e42634d9cd/mzaf_7224423421767640589.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/22/f3/8f/22f38fb9-1690-326a-d891-7aa946c2b06f/195497623273_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "DDU-DU DDU-DU",
      artist: "BLACKPINK",
      audio: {
        itunesId: 1398185834,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/68/fd/98/68fd98ca-f139-5336-df33-b7433105acf1/mzaf_9742795456269820828.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d8/c2/7b/d8c27bd6-8358-5f68-45b2-673bf6baa1fa/BLACKPINK_DIGITAL_SINGLE_IMAGE.jpg/600x600bb.jpg",
      },
      alternatives: ["Ddu Du Ddu Du", "뚜두뚜두"],
    },
    {
      name: "APT.",
      artist: "ROSÉ & Bruno Mars",
      audio: {
        itunesId: 1771105935,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/41/42/70414259-14f5-245e-bd79-93c80401d556/mzaf_8687698460653166345.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/14/66/2d14661b-345b-d0f3-4e86-56ef626e68aa/075679629203.jpg/600x600bb.jpg",
      },
      alternatives: ["APT", "Apartment"],
    },
    {
      name: "Gee",
      artist: "Girls' Generation",
      audio: {
        itunesId: 854911644,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/e6/bb/04e6bbf7-fb5f-dfde-efea-c1ae60e206f6/mzaf_5800170755931136448.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/18/6e/c6/186ec634-8a11-959d-12f5-47ac99f551ce/asset.jpg/600x600bb.jpg",
      },
      alternatives: ["SNSD"],
    },
    {
      name: "FANCY",
      artist: "TWICE",
      audio: {
        itunesId: 1555390187,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/f5/f7/e4f5f7d3-ffff-70e6-69a5-eb8e9263327d/mzaf_3167851399749861261.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/03/76/e6/0376e6f9-f6d8-68f7-ae85-1a4ef17002aa/00602508875229_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Super Shy",
      artist: "NewJeans",
      audio: {
        itunesId: 1692686518,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/0c/47/a00c4790-3bbe-c669-fc8b-d8779508b512/mzaf_4170831274187670095.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/63/e5/e2/63e5e2e4-829b-924d-a1dc-8058a1d69bd4/196922462702_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Next Level",
      artist: "aespa",
      audio: {
        itunesId: 1567326688,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/43/1e/0a/431e0a24-2c04-e738-2632-87462a20984d/mzaf_3158159453623406671.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/60/8d/ac/608dacc2-d6d6-462d-26f0-d693e4364751/artwork.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "LOVE DIVE",
      artist: "IVE",
      audio: {
        itunesId: 1616804152,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/71/d4/b171d4a4-0446-b7d6-d778-7de6ee31f779/mzaf_13755854455583478875.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/67/f8/16/67f8164a-bfc2-f29b-e241-800426a968ef/cover_KM0015013_1.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "God's Menu",
      artist: "Stray Kids",
      audio: {
        itunesId: 1608257484,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/67/b5/a867b513-b087-a390-e9b1-350febedc14e/mzaf_16854150010543181420.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/51/d8/58/51d858b1-94df-2047-d2b4-0378ca0cd9db/192641939440_Cover.jpg/600x600bb.jpg",
      },
      alternatives: ["神메뉴"],
    },
    {
      name: "Love Scenario",
      artist: "iKON",
      audio: {
        itunesId: 1339623399,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/29/01/732901ee-14be-612d-5269-5371d3c2518e/mzaf_9641375978379179831.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/66/b5/58/66b55853-9c6f-2faa-8193-d646eaa9c61c/iKON_cover.jpg/600x600bb.jpg",
      },
      alternatives: ["사랑을 했다"],
    },
    {
      name: "BANG BANG BANG",
      artist: "BIGBANG",
      audio: {
        itunesId: 1313176083,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/24/38/ec/2438ecc2-0771-6cef-c35f-57966425d0c9/mzaf_4471959493015191793.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/5b/9b/8e/5b9b8ef2-998e-1210-8454-dfebfbf6271c/BB_COVER_IMAGE_4000.jpg/600x600bb.jpg",
      },
      alternatives: ["뱅뱅뱅"],
    },
    {
      name: "Idol",
      artist: "YOASOBI",
      audio: {
        itunesId: 1679278167,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/db/16/f0db16be-457e-f10f-98b6-f30b11de34e4/mzaf_5189430943078523093.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/3a/17/eb/3a17eb30-eacb-82eb-51df-d1321dbb55bc/197188492205.jpg/600x600bb.jpg",
      },
      alternatives: ["アイドル"],
    },
    {
      name: "Lemon",
      artist: "Kenshi Yonezu",
      audio: {
        itunesId: 1537460612,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/17/9b/27179b15-2153-25e8-d035-35fdb4d059d8/mzaf_757024838235216109.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/86/b0/9d/86b09d63-367a-563a-1e24-d5d62c220ac8/jacket_SRCL09749B00Z_550.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Pretender",
      artist: "Official HIGE DANdism",
      audio: {
        itunesId: 1459216694,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/95/8d/6b/958d6b1a-b4f1-0c72-039b-ddb2fbf6489b/mzaf_170812766685279849.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1f/b6/36/1fb6364f-77fc-7653-3750-811631832ee9/PCCA_04785.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Gurenge",
      artist: "LiSA",
      audio: {
        itunesId: 1538286723,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/45/22/d7452274-6107-7ace-420b-1b509d55d067/mzaf_15546458713313472040.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b3/ae/3b/b3ae3bd0-47cc-6349-1d0d-a01928796a62/jacket_VVXX00432B00Z_550.jpg/600x600bb.jpg",
      },
      alternatives: ["紅蓮華", "Demon Slayer"],
    },
    {
      name: "Bling-Bang-Bang-Born",
      artist: "Creepy Nuts",
      audio: {
        itunesId: 1720332181,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/54/5e/5c545e9a-c8ca-c673-f85d-a74b14c2c882/mzaf_2313943576213161760.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/12/81/dc/1281dc28-48e6-5ff7-642d-6cf4d487d9e0/4547366660890.jpg/600x600bb.jpg",
      },
      alternatives: ["Bling Bang Bang Born"],
    },
    {
      name: "First Love",
      artist: "Hikaru Utada",
      audio: {
        itunesId: 1445055008,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8a/ef/99/8aef99aa-02e7-a0ed-62c2-52b8b7e0c438/mzaf_18106053477060712364.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/d1/a6/81/d1a681b9-aa68-6148-5a50-69fd4c95cc37/00602567241966.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Zenzenzense",
      artist: "RADWIMPS",
      audio: {
        itunesId: 1434005783,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f8/fd/9f/f8fd9f88-67e8-ce12-f44d-1b4fe421f1f9/mzaf_5313510550820503304.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/56/b3/8c/56b38c05-1728-402c-016c-c1e4b0635be8/4988031167618_cover.jpg/600x600bb.jpg",
      },
      alternatives: ["前前前世", "Zen Zen Zense"],
    },
    {
      name: "Shinunoga E-Wa",
      artist: "Fujii Kaze",
      audio: {
        itunesId: 1505498792,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b1/27/a4/b127a427-710b-e65f-e734-ead910b94cbc/mzaf_692825803667967327.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/96/4e/5b/964e5b6e-4766-63ba-7e50-9f8a5bd0569e/20UMGIM17280.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Shinunoga E Wa", "死ぬのがいいわ"],
    },
    {
      name: "Lathi",
      artist: "Weird Genius ft. Sara Fajira",
      audio: {
        itunesId: 1527301006,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ec/b0/54/ecb05429-bad1-8ff4-1a31-9994b49ebc0e/mzaf_13936174443129167767.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/93/de/ab/93deab54-8101-9eda-73ac-402a3a700017/20UMGIM69390.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Hampa",
      artist: "Ari Lasso",
      audio: {
        itunesId: 532142427,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/03/ac/ba/03acba56-1b75-9cb5-fb00-843bf362da45/mzaf_7249570962151001901.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/dd/d9/10/ddd91034-20a1-f90d-b9c9-69c77155ea51/Ari_Lasso.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Tak Ingin Usai",
      artist: "Keisya Levronka",
      audio: {
        itunesId: 1622350712,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/72/1e/92721efc-3297-7a35-61e3-870f648e9ef4/mzaf_14911265787430789012.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b7/84/b9/b784b951-965e-d98d-cc3a-2ee71d5881a5/22UMGIM47246.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Asmalibrasi",
      artist: "Soegi Bornean",
      audio: {
        itunesId: 1473767654,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/74/39/2e7439d4-8724-9916-b4f5-75b5e2ed36aa/mzaf_14985834562734454687.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/8b/c7/ad/8bc7ad8e-b53d-ed3a-8609-efb33e38eb11/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Rindu Setengah Mati",
      artist: "D'MASIV",
      audio: {
        itunesId: 1753305649,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2d/88/68/2d88688b-0974-54e3-e585-c1cbcbc9abe3/mzaf_7137676329638294487.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/8f/c6/208fc64e-b400-a22f-6ce9-4fb0df349f2d/24UMGIM29090.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Rindu 1/2 Mati"],
    },
    {
      name: "Pupus",
      artist: "Dewa 19",
      audio: {
        itunesId: 533699938,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3c/29/d7/3c29d717-d278-5b60-6921-c5ea24078c79/mzaf_2049185774083886456.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/47/e3/10/47e310f4-f7e5-3d7e-b23f-d058810765e4/dewa_cintailah_cinta.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Rumah Kita",
      artist: "God Bless",
      audio: {
        itunesId: 1535216435,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/60/12/14/601214ce-c1af-4960-fd6e-5b390dc27a81/mzaf_10435075406116647278.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/89/7d/46/897d464b-9aa5-babe-e106-c1d7754baf39/190295134235.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Mantan Terindah",
      artist: "Kahitna",
      audio: {
        itunesId: 1753728762,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/33/ae/5833aef9-7bdf-4253-4003-248dd2bbbc65/mzaf_5458471699317098421.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/41/ce/16/41ce161a-9ec5-f0f5-d9d5-2740b7eb274e/24UMGIM31085.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
  ],
};

/** Mostly international, with a few Indonesian classics mixed in. */
const TopHitsAllTimeCategory: CategoryMetadata = {
  name: "Top Hits All Time",
  folder: "top-hits-all-time",
  examples: [
    {
      name: "Billie Jean",
      artist: "Michael Jackson",
      audio: {
        itunesId: 273598914,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/45/ac/2e45ac8d-80fd-c6cc-6c2f-e13ba72f6395/mzaf_5270213574920944683.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/67/c6/c9/67c6c9b0-e879-7e4d-fcda-dc52f758ec43/888880457066.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Smells Like Teen Spirit",
      artist: "Nirvana",
      audio: {
        itunesId: 1586410661,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b0/36/9c/b0369c24-5047-1f93-a228-64ecec779cdc/mzaf_17479720470163953122.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/5c/53/5d/5c535d31-9c80-c752-3ea3-887615eb7d51/21UM1IM09416.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Hotel California",
      artist: "Eagles",
      audio: {
        itunesId: 1293903289,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bb/05/7f/bb057fab-c8e2-1dfc-eae0-e717d476ae4c/mzaf_10561925126530909587.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8f/f0/88/8ff088ee-bd18-8a27-1bb6-c0e44ad91cb6/603497862542.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Sweet Child O' Mine",
      artist: "Guns N' Roses",
      audio: {
        itunesId: 1377826892,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/cb/f3/0dcbf381-7cbf-78b8-7f74-d5789adf65a1/mzaf_17081805577020235844.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/56/47/b7/5647b700-6b9d-9e72-ec9f-51140b6d4492/00602567673781.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Sweet Child of Mine"],
    },
    {
      name: "Hey Jude",
      artist: "The Beatles",
      audio: {
        itunesId: 1441133277,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/08/f5/3d08f5d7-1e0a-99d9-1085-d50ecc972bb9/mzaf_1689604474306790314.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a6/8b/65/a68b657c-cac6-68e6-3bde-b79d58fbc795/18UMGIM30762.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Imagine",
      artist: "John Lennon",
      audio: {
        itunesId: 1440853776,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/4e/8c/7d4e8ced-a37b-fab9-c66a-f3b4d6f043cb/mzaf_1566428042492234227.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/21/e3/b0/21e3b048-c917-92c4-bd7d-ace44797b388/13UABIM52808.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "I Will Always Love You",
      artist: "Whitney Houston",
      audio: {
        itunesId: 388151901,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/d2/1a/03d21aca-c69e-09af-03ef-118004e68ab5/mzaf_17408932698913708736.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/82/f3/e9/82f3e968-8174-c5eb-7fc5-36384d050129/dj.mdauihuy.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Like a Prayer",
      artist: "Madonna",
      audio: {
        itunesId: 83445997,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/23/82/0b238289-52e2-2107-5531-181836267ed2/mzaf_6726729811402686020.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/20/3c/f5/203cf53d-689e-528f-29d7-ba33758254aa/mzi.rotbotfl.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Wonderwall",
      artist: "Oasis",
      audio: {
        itunesId: 537715121,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/18/4f/08/184f08e2-f0c1-896d-1341-f1baede5a5c6/mzaf_10747790352512344602.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a1/2a/6c/a12a6c65-fc8d-a61e-762c-42860d181bd2/884977638448.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Rolling in the Deep",
      artist: "Adele",
      audio: {
        itunesId: 413623677,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/89/27/1b/89271b8c-74c5-955a-ed3b-86e44e5012bf/mzaf_14153268409398031391.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7a/80/6a/7a806a9a-ba56-57c0-f6c7-59cfc1ca2abf/634904852160.png/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Hey Ya!",
      artist: "OutKast",
      audio: {
        itunesId: 1774799818,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7b/90/59/7b9059ba-a8f2-2540-5bbb-d63a178bd8ce/mzaf_1797078659976130902.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/71/ae/6a/71ae6a46-99a6-e9d8-d7f3-41c0f2df45c4/196872579123.jpg/600x600bb.jpg",
      },
      alternatives: ["Hey Ya"],
    },
    {
      name: "Africa",
      artist: "Toto",
      audio: {
        itunesId: 185717604,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bb/3d/07/bb3d07a3-b3af-2c99-5c9f-eb72796268c2/mzaf_11871467005041854011.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/69/ce/d2/69ced240-07a7-2a04-bbab-2afbacf30809/074643772822.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Don't Stop Believin'",
      artist: "Journey",
      audio: {
        itunesId: 1640102584,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/24/d5/86/24d5863d-fa9f-ec0c-2f13-d2544a099e0f/mzaf_2942712645288810316.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/47/d6/fe/47d6fe2f-b14c-d8a7-597c-8a40e094364e/886449932795.jpg/600x600bb.jpg",
      },
      alternatives: ["Don't Stop Believing"],
    },
    {
      name: "Livin' on a Prayer",
      artist: "Bon Jovi",
      audio: {
        itunesId: 1422955211,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/15/30/75153020-b7c4-7958-8907-4aa1b965dc24/mzaf_2377504467597068152.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/40/16/3e/40163e24-6985-b785-d4ea-cbae07d74812/06UMGIM05422.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Living on a Prayer"],
    },
    {
      name: "My Heart Will Go On",
      artist: "Céline Dion",
      audio: {
        itunesId: 1481507900,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f4/e9/69/f4e9695a-ab90-1946-abe0-77e8fa96ccfc/mzaf_10170763914731960323.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/35/d0/e335d074-3d62-f1ca-0ebd-dbc79f7eb477/886447917251.jpg/600x600bb.jpg",
      },
      alternatives: ["Titanic"],
    },
    {
      name: "...Baby One More Time",
      artist: "Britney Spears",
      audio: {
        itunesId: 273143820,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2a/ef/e5/2aefe5c7-e83b-07b1-227e-117347aa3006/mzaf_11333878250757508664.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/51/73/28/5173280b-9b5e-c5e4-d3f8-a2612d044543/888880423368.jpg/600x600bb.jpg",
      },
      alternatives: ["Baby One More Time"],
    },
    {
      name: "Crazy in Love",
      artist: "Beyoncé ft. Jay-Z",
      audio: {
        itunesId: 201274644,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/7f/b3/7a7fb397-c707-f7a6-93be-1db3cd1c7fcb/mzaf_10719026518601275807.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/03/c5/d4/mzi.ldvrmhxt.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Umbrella",
      artist: "Rihanna ft. Jay-Z",
      audio: {
        itunesId: 1442578708,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/21/0c/db/210cdb29-6d50-c35e-4c62-e8f64fe580a8/mzaf_5848168404939460427.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ff/ed/70/ffed704e-95e3-b433-ea40-e0e78d07aef6/08UMGIM10017.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Bad Guy",
      artist: "Billie Eilish",
      audio: {
        itunesId: 1450695739,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/87/1f/c3871f7e-3260-d615-1c66-5fdca2c3a48f/mzaf_10721331211699880949.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1a/37/d1/1a37d1b1-8508-54f2-f541-bf4e437dda76/19UMGIM05028.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Despacito",
      artist: "Luis Fonsi & Daddy Yankee",
      audio: {
        itunesId: 1447401620,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0d/cb/ec/0dcbec41-5e9e-bd09-7cdd-fdff44acdf78/mzaf_17345185466754008149.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e2/ef/f0/e2eff0bc-c51d-7de5-9280-6891ddcee71b/18UMGIM85289.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Blinding Lights",
      artist: "The Weeknd",
      audio: {
        itunesId: 1505683988,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1d/44/0d/1d440dbc-9832-08e6-080d-aa1e1bacf40c/mzaf_3600642016947675074.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/03/e1/67/03e167d6-ee05-eb32-55e9-c5040f55a8bf/20UMGIM21166.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Dancing Queen",
      artist: "ABBA",
      audio: {
        itunesId: 1440820267,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/9d/e3/d29de3af-c080-8558-6c41-823b9ab5bb6b/mzaf_18371402234402526781.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/69/4d/b4/694db440-1fdd-0112-16a0-ae501501cb32/14UMGIM07610.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Laskar Pelangi",
      artist: "Nidji",
      audio: {
        itunesId: 766160395,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/69/d7/5869d728-bd49-52e0-a7e5-4aa8007112d0/mzaf_17684138070605829153.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ce/dd/97/cedd97a8-c784-2508-9356-d6cbc9b9a195/NIDJI_LASKAR_PELANGI.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Cinta Luar Biasa",
      artist: "Andmesh",
      audio: {
        itunesId: 1483031827,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ea/2e/af/ea2eafa1-80e6-6411-abef-b24cd55329de/mzaf_5221466587592102008.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/16/03/44/160344ed-9ce4-6338-8f8a-c88cb651f277/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Akad",
      artist: "Payung Teduh",
      audio: {
        itunesId: 1318701282,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/58/ca/c758caf3-1a5a-762e-e0b2-636ca49d3eb7/mzaf_1435112349642695334.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/6d/fa/28/6dfa28fc-4973-2319-a633-6193635ab8d7/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Sempurna",
      artist: "Andra and The Backbone",
      audio: {
        itunesId: 1566337654,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/63/ef/0c/63ef0c27-1d16-717a-b8c7-cd0522fe8b8f/mzaf_2266158215694571598.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/77/76/9f/77769f6a-bdba-09ee-2d22-ba89fdc19010/190296746949.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Bento",
      artist: "Iwan Fals & Swami",
      audio: {
        itunesId: 1577743417,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/73/c4/b5/73c4b5c4-dc86-a295-a19c-89eaf2cc9b6c/mzaf_17586493040438184531.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/71/d8/99/71d89975-e1ee-6694-7d05-ef0a9c60d91c/dj.qyacxtqj.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Pelangi di Matamu",
      artist: "Jamrud",
      audio: {
        itunesId: 1536569098,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/aa/b5/af/aab5afe9-3805-af6c-9bff-64d700ca876b/mzaf_8761419501565599243.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/20/b6/86/20b68651-e1d8-aace-adf1-6a708199a588/190295133986.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Bintang di Surga",
      artist: "Peterpan",
      audio: {
        itunesId: 1768958084,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2f/84/c1/2f84c171-3a65-a4c4-9ef9-c8ab96de6aa7/mzaf_6671966090106159560.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2a/11/6c/2a116c07-59f8-5429-f67f-723ded752482/24UMGIM29484.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Melukis Senja",
      artist: "Budi Doremi",
      audio: {
        itunesId: 1882693855,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ee/9b/a7/ee9ba70c-57c4-9a95-3fa2-a47afe3c6134/mzaf_7282129553025962111.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/22/8f/6a/228f6a88-8deb-9b2c-90f2-f76005a681ea/810009356929_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
  ],
};

const TebakLaguCategory: CategoryMetadata = {
  name: "Tebak Lagu",
  folder: "tebak-lagu",
  examples: [
    {
      name: "Kangen",
      artist: "Dewa 19",
      audio: {
        itunesId: 1594602986,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/32/bd/7832bd97-72ce-2eb1-4e42-e979be3975b2/mzaf_1951533763365396634.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/39/59/b0/3959b0f9-d9f1-a458-44db-6d1dd2f60a05/190296432903.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Dan...",
      artist: "Sheila On 7",
      audio: {
        itunesId: 326500979,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/08/f7/9808f7ad-8328-7780-5d22-aa52b878bd45/mzaf_13785359830703877395.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/90/01/6d/mzi.ywjxtlbq.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Mungkin Nanti",
      artist: "Peterpan",
      audio: {
        itunesId: 1768958138,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/56/e7/0156e796-bd99-0a42-86ff-99dc67292b9c/mzaf_12253537120546551381.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4f/90/90/4f90906a-1fc2-0ebb-d4b3-b154f84e3e55/24UMGIM29463.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Separuh Aku",
      artist: "NOAH",
      audio: {
        itunesId: 1753311080,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f4/a4/b6/f4a4b689-ef97-5610-7b0c-e94a55cb5176/mzaf_5694551184519815672.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3f/0b/52/3f0b5222-7709-df06-aa80-83bbf7225779/24UMGIM29039.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Hati-Hati di Jalan",
      artist: "Tulus",
      audio: {
        itunesId: 1612164667,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bb/50/cd/bb50cd11-dbbc-f84e-1244-f1b786af7ab4/mzaf_15441108959417505948.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6f/18/10/6f1810e0-2d6a-a456-1362-de607c70408a/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Could It Be",
      artist: "Raisa",
      audio: {
        itunesId: 1509860475,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/43/15/cf/4315cf52-00a9-37c8-995e-0557a5b44ecb/mzaf_8363469102993865692.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/68/c4/34/68c434f3-8687-b10b-bca9-3d515e9f719d/20UMGIM28437.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Uptown Funk",
      artist: "Mark Ronson ft. Bruno Mars",
      audio: {
        itunesId: 956024318,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/55/fe/3855feef-5884-9f0c-a1a5-5c1a9ff4e269/mzaf_16034847874510944537.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music5/v4/43/03/57/430357e0-e142-8d4d-ca56-87f4bd41e017/886444976145.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Bohemian Rhapsody",
      artist: "Queen",
      audio: {
        itunesId: 6781027645,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/10/de/4410de9b-4b10-c763-baf8-c4911c032248/mzaf_3700911105004619705.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/62/2e/97/622e97c4-d620-2ae1-2a47-a32e16a01492/602567988847.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Yellow",
      artist: "Coldplay",
      audio: {
        itunesId: 1122782283,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/66/f3/1a/66f31a76-a6ed-cb4c-f353-23310a7ae9a8/mzaf_10593596652344378873.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/93/8c/f5938c49-964c-31d1-4b33-78b634f71fb7/190295978075.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Tegar",
      artist: "Rossa",
      audio: {
        itunesId: 1826927577,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2e/30/9c/2e309c8f-e138-f1e6-87cd-bdc7965bb1c2/mzaf_6793772761306217559.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/74/9d/74/749d74cb-b619-e5a3-91be-a9518c15f811/25UMGIM92640.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Sial",
      artist: "Mahalini",
      audio: {
        itunesId: 1667204896,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/80/9d/91809d97-35d2-8531-cf14-fad1b9350d83/mzaf_13487711256406210167.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/ee/3c/96/ee3c9611-4be3-c95d-831a-1b85048c545f/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Shape of You",
      artist: "Ed Sheeran",
      audio: {
        itunesId: 1193701392,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/c7/4f/44c74f0d-72dc-6143-d4d0-ba14d661ca0d/mzaf_9566898362556366703.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Someone You Loved",
      artist: "Lewis Capaldi",
      audio: {
        itunesId: 1441539154,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/95/7f/3c/957f3c65-d179-e26e-6517-ebf2b10eaeb8/mzaf_8568102570237224733.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/05/f7/af/05f7af37-526e-5e6e-e4cd-9e4bc3da0756/18UMGIM52528.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Bertaut",
      artist: "Nadin Amizah",
      audio: {
        itunesId: 1512861068,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/5f/0f/695f0f18-4d4a-e00f-557a-482ba64c4390/mzaf_16230878472979709887.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1d/10/9b/1d109b17-1bbf-1894-e774-4d9ad6baa7b3/cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Seluruh Nafas Ini",
      artist: "Last Child",
      audio: {
        itunesId: 1882470447,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a9/9d/c8/a99dc86c-053e-cfc6-28af-4680731a825b/mzaf_889313534229899198.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2c/68/78/2c6878ff-3d5b-f414-a41f-e56360025963/8995888625228_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Andai Ku Tahu",
      artist: "UNGU",
      audio: {
        itunesId: 1830204521,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/34/18/5c/34185cd7-ba70-0cb2-66f3-24106634fd0d/mzaf_7659883176782447904.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/29/f2/8d/29f28df9-b2b5-97ad-160d-4d26a00efb90/25UM1IM02719.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Karena Kucinta Kau",
      artist: "Bunga Citra Lestari",
      audio: {
        itunesId: 658215411,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/21/f7/2b/21f72beb-a152-acf4-acb9-1c65582d86dd/mzaf_12608970593721985669.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/86/f4/2c/86f42c4b-ae9b-c57e-4c0b-5d54f782e04a/COVER_BCL.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Kasih Tak Sampai",
      artist: "Padi",
      audio: {
        itunesId: 326493188,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/15/0e/57/150e5785-1f81-e9c9-00b7-e4eaa9432c3e/mzaf_9263140627925167303.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music/f9/5d/f9/mzi.cqsqbhcm.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Ku Tak Bisa",
      artist: "Slank",
      audio: {
        itunesId: 1550370955,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/be/ea/60/beea601d-9ebb-d5d2-4afb-9f2bd35018cd/mzaf_4849023038065213672.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5d/f2/58/5df2581f-d231-24af-51c5-ae4bd33c441d/190295109165.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
  ],
};

/**
 * The 50 biggest K-pop songs of all time -- a hand-picked list across the
 * eras (Wonder Girls and BIGBANG to NewJeans and aespa), one original Korean
 * release each. Previews from the iTunes Search API.
 */
const TopKPopAllTimeCategory: CategoryMetadata = {
  name: "Top K-Pop All Time",
  folder: "top-k-pop-all-time",
  examples: [
    {
      name: "Gangnam Style",
      artist: "PSY",
      audio: {
        itunesId: 1445144527,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/00/53/c6/0053c6f7-6342-7a3d-37c5-60b896948bdb/mzaf_10727579274479911915.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7c/52/87/7c5287bc-818f-55ed-e607-08b052963632/12UMGIM50914.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["강남스타일"],
    },
    {
      name: "Dynamite",
      artist: "BTS",
      audio: {
        itunesId: 1627575419,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/43/06/1e/43061eb6-9052-60da-7e95-aed315c0b34c/mzaf_2639750113226374892.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Butter",
      artist: "BTS",
      audio: {
        itunesId: 1627575769,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/c8/46/80c84615-efb7-b538-d818-226cf7803358/mzaf_11498582023380901573.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Boy With Luv",
      artist: "BTS ft. Halsey",
      audio: {
        itunesId: 1599172208,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/8d/84/0b8d84e5-5273-ae21-0c6e-591af6097294/mzaf_16252906211188582302.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/40/d4/93/40d493e3-ac9e-1746-8d4c-f380f27c97cb/193483706238_Cover.jpg/600x600bb.jpg",
      },
      alternatives: ["Boy With Love","작은 것들을 위한 시"],
    },
    {
      name: "DNA",
      artist: "BTS",
      audio: {
        itunesId: 1598730623,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/09/d0/d409d0b1-b411-4f5e-838f-f83e886a0931/mzaf_4091230585279402671.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ff/00/2c/ff002c29-6da9-1a26-16b3-282a73180366/192562871591_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Fake Love",
      artist: "BTS",
      audio: {
        itunesId: 1598730630,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0b/d4/c9/0bd4c96a-42f9-ba5b-61ae-b892eedc07bb/mzaf_13192440704264218610.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ff/00/2c/ff002c29-6da9-1a26-16b3-282a73180366/192562871591_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Spring Day",
      artist: "BTS",
      audio: {
        itunesId: 1596529381,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ba/76/d5/ba76d586-0dac-c800-f08d-467aef7dc9c0/mzaf_12707603572181808804.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ce/fb/eb/cefbebd4-d53b-8d6c-33cf-2ee55408bd79/8804775077494_Cover.jpg/600x600bb.jpg",
      },
      alternatives: ["봄날"],
    },
    {
      name: "Blood Sweat & Tears",
      artist: "BTS",
      audio: {
        itunesId: 1596532481,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c6/38/53/c63853cb-ac99-bcd7-2aae-32c89e75a618/mzaf_13843048239119273956.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/71/43/02/714302d0-a9d6-5d03-4967-c3c2c23df962/8804775073618_Cover.jpg/600x600bb.jpg",
      },
      alternatives: ["Blood Sweat and Tears","피 땀 눈물"],
    },
    {
      name: "Idol",
      artist: "BTS",
      audio: {
        itunesId: 1598730980,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/66/e4/ed66e4b9-85a6-931b-d9f7-cd6728ca4ef5/mzaf_7284917574445292460.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ff/00/2c/ff002c29-6da9-1a26-16b3-282a73180366/192562871591_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "DDU-DU DDU-DU",
      artist: "BLACKPINK",
      audio: {
        itunesId: 1551479993,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/1e/1a/551e1aca-9847-6730-9c3f-3297ae3605b8/mzaf_5850823266050053080.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5e/5d/c3/5e5dc3a6-797b-dee5-9f51-2dcbf447c48e/19UMGIM05046.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Ddu Du Ddu Du","뚜두뚜두"],
    },
    {
      name: "Kill This Love",
      artist: "BLACKPINK",
      audio: {
        itunesId: 1551479992,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/d1/92/22d1925f-3638-4cba-c638-7195b2778d5e/mzaf_15469869816076925795.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d6/2a/db/d62adbe1-6994-581c-b3b2-aeacafa35c1d/19UMGIM30819.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "How You Like That",
      artist: "BLACKPINK",
      audio: {
        itunesId: 1533894669,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/b2/b1/8fb2b1a2-2498-9490-82f8-0226abfa9dc9/mzaf_9379484322617408629.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c3/64/46/c364465f-6271-8aae-93a8-b9979d2befe5/20UMGIM82075.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Pink Venom",
      artist: "BLACKPINK",
      audio: {
        itunesId: 1639174482,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/b1/5f/adb15f40-9ec1-a74e-e089-9457c56f6b79/mzaf_11352619383618142718.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/72/48/88/72488832-558c-fcba-4aa0-03d88dc79eb3/22UMGIM87808.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "As If It's Your Last",
      artist: "BLACKPINK",
      audio: {
        itunesId: 1251249891,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/06/72/3206723c-410f-9612-04b3-cde384fd0738/mzaf_17471377313065427233.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0b/d6/6e/0bd66efc-caba-41e0-7d84-c92e925b1d94/as_if_its_your_last.jpg/600x600bb.jpg",
      },
      alternatives: ["마지막처럼"],
    },
    {
      name: "Good Day",
      artist: "IU",
      audio: {
        itunesId: 409076748,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/12/de/86/12de86be-3968-e309-f4da-3e624ec4ff49/mzaf_11516704482831655132.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6d/2e/c9/6d2ec954-d8d8-b26a-1a8f-def6026815c5/mzi.orccormf.jpg/600x600bb.jpg",
      },
      alternatives: ["좋은 날"],
    },
    {
      name: "Gee",
      artist: "Girls' Generation",
      audio: {
        itunesId: 854911644,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/e6/bb/04e6bbf7-fb5f-dfde-efea-c1ae60e206f6/mzaf_5800170755931136448.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/18/6e/c6/186ec634-8a11-959d-12f5-47ac99f551ce/asset.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Tell Me",
      artist: "Wonder Girls",
      audio: {
        itunesId: 1698697000,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/bf/38/94bf3871-23bb-8ace-8c33-24698a68adb0/mzaf_16914621104785353681.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9c/f6/bb/9cf6bb20-1217-299b-795f-dab1a344b450/8804775027727_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Nobody",
      artist: "Wonder Girls",
      audio: {
        itunesId: 1699171680,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8b/8e/ef/8b8eef3e-ee1e-23ab-951a-fa29f4b70a48/mzaf_11412424461222179962.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4b/6a/5e/4b6a5ed9-be10-aa8f-1140-ceef633a22eb/8804775031021_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Fantastic Baby",
      artist: "BIGBANG",
      audio: {
        itunesId: 940055010,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fb/65/39/fb653909-7a9d-4efc-20a4-d8b3e19afcfe/mzaf_13486826467440723222.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/27/7c/6f/277c6f11-970b-9984-f447-d2964c89ee9c/dj.npuvapqi.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Bang Bang Bang",
      artist: "BIGBANG",
      audio: {
        itunesId: 1313176083,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/24/38/ec/2438ecc2-0771-6cef-c35f-57966425d0c9/mzaf_4471959493015191793.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/5b/9b/8e/5b9b8ef2-998e-1210-8454-dfebfbf6271c/BB_COVER_IMAGE_4000.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Lies",
      artist: "BIGBANG",
      audio: {
        itunesId: 1330947216,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b9/9d/99/b99d9963-93c6-9362-25f7-7c94dcbe7d42/mzaf_11316938010418266906.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/80/7e/de/807edef3-53a7-41aa-47d0-2c9fc5c16045/KakaoTalk_Photo_2018-01-03-19-36-56.jpg/600x600bb.jpg",
      },
      alternatives: ["거짓말"],
    },
    {
      name: "Haru Haru",
      artist: "BIGBANG",
      audio: {
        itunesId: 1346470976,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/be/3a/b6be3ad7-1162-4914-2330-abc7bd6c74a1/mzaf_2003389308504124525.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b9/9e/94/b99e9493-030c-5f73-b5c8-e69de5b04a6d/edit_3rd.jpg/600x600bb.jpg",
      },
      alternatives: ["하루하루"],
    },
    {
      name: "I Am the Best",
      artist: "2NE1",
      audio: {
        itunesId: 1445168940,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/76/6a/52/766a5271-b18a-7e9f-5ccf-24522a40804e/mzaf_18055857784712556486.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/48/3e/fe/483efe97-21b7-f5d2-a9fb-7c42b79d572a/00602547185242.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["내가 제일 잘 나가"],
    },
    {
      name: "I Don't Care",
      artist: "2NE1",
      audio: {
        itunesId: 1339060469,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/6e/2a/a06e2aa3-ada7-26ee-e3e0-f78443d828b6/mzaf_14548401311631111456.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ad/54/17/ad54177e-3f63-2e84-67f0-640627feeb97/8806384562958.jpg/600x600bb.jpg",
      },
      alternatives: ["아파"],
    },
    {
      name: "Sorry, Sorry",
      artist: "Super Junior",
      audio: {
        itunesId: 854890251,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/83/14/418314c8-75b8-a609-0206-57e55a77a7e3/mzaf_870384710444515739.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d4/f5/55/d4f555bb-e12d-807d-2c12-f8817f0fa6e7/asset.jpg/600x600bb.jpg",
      },
      alternatives: ["Sorry Sorry"],
    },
    {
      name: "Growl",
      artist: "EXO",
      audio: {
        itunesId: 854908245,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/4a/33/5c4a33ea-7ac7-e4f7-3416-7f7f64f2f26f/mzaf_13482719509545056838.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3a/10/77/3a1077bc-cfb4-dc63-eb69-bf8bc7d7245e/asset.jpg/600x600bb.jpg",
      },
      alternatives: ["으르렁"],
    },
    {
      name: "Love Shot",
      artist: "EXO",
      audio: {
        itunesId: 1446231541,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/b5/0d/70b50d39-ec5f-8774-5af5-07f45b9db1a6/mzaf_18100303014437396047.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/41/9a/62/419a621b-bd1a-c9ba-2c77-fe3b233a33b4/EXO_DC.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Cheer Up",
      artist: "TWICE",
      audio: {
        itunesId: 1555389973,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/50/30/3d5030a5-41ef-aaeb-0bf4-0c7bad2a75ba/mzaf_2690744486775202166.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7d/46/66/7d4666f3-1dec-c3ae-e81c-1efef0ae5d6b/00602508870033_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "TT",
      artist: "TWICE",
      audio: {
        itunesId: 1555401122,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/46/d2/4746d202-db33-8a12-7b0a-294b7ad8179a/mzaf_3164023858517556590.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0e/c5/67/0ec5678b-9070-ac48-f01d-c8af72b92d01/00602508870064_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Fancy",
      artist: "TWICE",
      audio: {
        itunesId: 1555390187,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/f5/f7/e4f5f7d3-ffff-70e6-69a5-eb8e9263327d/mzaf_3167851399749861261.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/03/76/e6/0376e6f9-f6d8-68f7-ae85-1a4ef17002aa/00602508875229_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "What is Love?",
      artist: "TWICE",
      audio: {
        itunesId: 1555390083,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/29/e2/1129e2b9-2d59-c3bf-9242-982aa012cb95/mzaf_2107069738025586373.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7e/41/69/7e4169e8-8358-27ff-66b4-1564ec800abd/00602508875137_Cover.jpg/600x600bb.jpg",
      },
      alternatives: ["What is Love"],
    },
    {
      name: "Bad Boy",
      artist: "Red Velvet",
      audio: {
        itunesId: 1341259542,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/29/91/862991b4-d7a7-434a-9679-8a180ab28d4f/mzaf_16840933156895189706.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e2/36/4b/e2364b01-f3f9-c67f-7194-81854a14e540/dj.lcmtrdtw.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Psycho",
      artist: "Red Velvet",
      audio: {
        itunesId: 1491888506,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/01/0d/cb/010dcb95-4d2e-c56d-66b6-aa32d244d604/mzaf_10666588273897692200.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/92/5d/da/925ddaf9-1108-ddc9-ce9c-34247d6ffce4/D-Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Red Flavor",
      artist: "Red Velvet",
      audio: {
        itunesId: 1256504651,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8e/81/c7/8e81c706-8234-a843-334d-7f2b24ffe5e6/mzaf_2404903883864962137.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9c/0f/10/9c0f107b-5c6a-eb24-c4f6-74661f5f19db/RV-DIGITAL_COVER.jpg/600x600bb.jpg",
      },
      alternatives: ["빨간 맛"],
    },
    {
      name: "Super Shy",
      artist: "NewJeans",
      audio: {
        itunesId: 1692686518,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/0c/47/a00c4790-3bbe-c669-fc8b-d8779508b512/mzaf_4170831274187670095.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/63/e5/e2/63e5e2e4-829b-924d-a1dc-8058a1d69bd4/196922462702_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Hype Boy",
      artist: "NewJeans",
      audio: {
        itunesId: 1635469851,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/f3/08/85f30899-e93c-35e2-4742-df57fc2d3552/mzaf_14134842621180071043.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/4e/64/34/4e64344b-3ac6-c503-2c41-257a15401416/192641873096_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Ditto",
      artist: "NewJeans",
      audio: {
        itunesId: 1657231962,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/72/66/8572665a-d35f-ce5d-43c5-9ae4b69b4b46/mzaf_2317272666428796662.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f6/29/42/f629426e-92fe-535c-cbe4-76e70850819b/196922287107_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "OMG",
      artist: "NewJeans",
      audio: {
        itunesId: 1659513445,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/d4/4a/a7d44a6d-0044-36dc-4061-a90fb469c849/mzaf_14382190698601624004.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/48/96/08/4896085e-b550-cb0a-3e5b-1f203521cb82/196922265464_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Love Dive",
      artist: "IVE",
      audio: {
        itunesId: 1616804152,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/71/d4/b171d4a4-0446-b7d6-d778-7de6ee31f779/mzaf_13755854455583478875.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/67/f8/16/67f8164a-bfc2-f29b-e241-800426a968ef/cover_KM0015013_1.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "I AM",
      artist: "IVE",
      audio: {
        itunesId: 1680047366,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7d/58/dc/7d58dcfe-20ae-643e-d160-2bbb49628383/mzaf_15653119750983230833.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/3a/23/b7/3a23b7f4-0b43-df9d-b7e4-14f992443324/197188335663.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Next Level",
      artist: "aespa",
      audio: {
        itunesId: 1567326688,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/43/1e/0a/431e0a24-2c04-e738-2632-87462a20984d/mzaf_3158159453623406671.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/60/8d/ac/608dacc2-d6d6-462d-26f0-d693e4364751/artwork.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Supernova",
      artist: "aespa",
      audio: {
        itunesId: 1773694544,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f6/cc/58/f6cc5863-c60a-caac-e7f8-bd66b414a917/mzaf_8631809138360097160.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/7e/e0/507ee09f-ccfd-1e3c-af90-ca5e92b1221b/00888735949869_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Antifragile",
      artist: "LE SSERAFIM",
      audio: {
        itunesId: 1647830390,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9c/5b/33/9c5b33cb-f6c0-1cf5-61c4-ac465bce2b7b/mzaf_16974808219393622487.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c8/79/da/c879dadf-db1e-95a5-caf5-b18c7c81d2b6/192641874413_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Queencard",
      artist: "(G)I-DLE",
      audio: {
        itunesId: 1802620989,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/40/a5/4540a5a8-906d-718e-6681-86c8b4c0c019/mzaf_1989940222119268016.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7b/59/56/7b59565a-c6bd-a615-9cc2-955cb8481dfb/8804775254703.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Seven",
      artist: "Jung Kook ft. Latto",
      audio: {
        itunesId: 1709555102,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/87/fc/7c/87fc7ced-ace9-2ec4-2e8a-c9a64c841a15/mzaf_3965990725450677139.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/86/78/b4/8678b4b3-2341-7239-b6cb-bcfdaef0e4e0/196922656545_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "APT.",
      artist: "ROSÉ & Bruno Mars",
      audio: {
        itunesId: 1773452221,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/15/38/7a1538f3-f41a-a2eb-0f24-8eb6712ee043/mzaf_7740628412097685267.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/1a/7d/2d1a7d91-587e-0ceb-d434-327bd66d9e86/075679628312.jpg/600x600bb.jpg",
      },
      alternatives: ["APT","Apateu"],
    },
    {
      name: "God's Menu",
      artist: "Stray Kids",
      audio: {
        itunesId: 1608257484,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/67/b5/a867b513-b087-a390-e9b1-350febedc14e/mzaf_16854150010543181420.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/51/d8/58/51d858b1-94df-2047-d2b4-0378ca0cd9db/192641939440_Cover.jpg/600x600bb.jpg",
      },
      alternatives: ["神메뉴","Gods Menu"],
    },
    {
      name: "Wannabe",
      artist: "ITZY",
      audio: {
        itunesId: 1608253214,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ac/3b/4e/ac3b4ed6-eedb-58a3-9dd1-f3ae260d6bb3/mzaf_6540732533273065104.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/40/b0/1a/40b01aff-1aa6-5dda-4263-00384501ae35/192641939570_Cover.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Very Nice",
      artist: "SEVENTEEN",
      audio: {
        itunesId: 1130828898,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9a/e9/7a/9ae97a20-1d23-7e32-6250-348bc30c24a5/mzaf_16842603062944248890.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/32/cb/c4/32cbc434-82b9-6b8e-8cc8-752b554b49f9/cover-.jpg/600x600bb.jpg",
      },
      alternatives: ["아주 NICE"],
    },
    {
      name: "Ring Ding Dong",
      artist: "SHINee",
      audio: {
        itunesId: 854916106,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ca/10/fd/ca10fd6f-aa22-f664-7a60-9daf7c69d10e/mzaf_3998207225984436680.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6c/44/90/6c449066-229a-775c-9f9d-5ece1be8adc6/asset.jpg/600x600bb.jpg",
      },
      alternatives: ["링딩동"],
    },
  ],
};

/**
 * The 50 biggest rock songs of all time -- a hand-picked list from the
 * Stones and Led Zeppelin through Nirvana to The Killers, studio
 * recordings only. Previews from the iTunes Search API.
 */
const TopRockAllTimeCategory: CategoryMetadata = {
  name: "Top Rock All Time",
  folder: "top-rock-all-time",
  examples: [
    {
      name: "Bohemian Rhapsody",
      artist: "Queen",
      audio: {
        itunesId: 6781080934,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bb/b7/14/bbb714e5-8d2f-dc88-8773-67b19d71178b/mzaf_6782698911866218823.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/15/c7/55/15c755bc-7603-3ce3-e243-e59f1f9863ea/602527724171.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Stairway to Heaven",
      artist: "Led Zeppelin",
      audio: {
        itunesId: 580708180,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/e9/c8/a2e9c8fb-e282-9e9d-b5f9-d44fadb07e1e/mzaf_13939222705716798166.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5c/15/9b/5c159b27-95ca-b9a7-84e3-28e795fffd39/dj.kvkrpptq.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Smells Like Teen Spirit",
      artist: "Nirvana",
      audio: {
        itunesId: 1440783625,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/65/49/4e/65494e02-b6d3-26d8-6b0c-9bd98dcf4d5d/mzaf_7665413316386155700.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/95/fd/b9/95fdb9b2-6d2b-92a6-97f2-51c1a6d77f1a/00602527874609.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Hotel California",
      artist: "Eagles",
      audio: {
        itunesId: 635770202,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7b/7d/84/7b7d84d1-52e9-7fac-0a4b-8fde4dc5acaa/mzaf_3506302354204978680.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/88/16/2c/88162c3d-46db-8321-61f3-3a47404cfe76/075596050920.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Sweet Child O' Mine",
      artist: "Guns N' Roses",
      audio: {
        itunesId: 1377813701,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a5/82/2d/a5822d67-2e65-fe95-511e-1f785d23e5cc/mzaf_8619467974951398014.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a0/4d/c4/a04dc484-03cc-02aa-fa82-5334fcb4bc16/18UMGIM24878.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Sweet Child of Mine"],
    },
    {
      name: "Back in Black",
      artist: "AC/DC",
      audio: {
        itunesId: 574050602,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/08/2e/ac/082eac8c-1d0e-f72f-7b37-b8e037ff1579/mzaf_7587164327744022409.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1e/14/58/1e145814-281a-58e0-3ab1-145f5d1af421/886443673441.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Highway to Hell",
      artist: "AC/DC",
      audio: {
        itunesId: 574044008,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d0/54/a9/d054a909-fe00-757a-b5fb-3760ea7cdf13/mzaf_15087080229874880055.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b9/c8/ef/b9c8ef42-bbc9-64df-11f8-717571f6730f/886443673458.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "(I Can't Get No) Satisfaction",
      artist: "The Rolling Stones",
      audio: {
        itunesId: 1440743544,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ee/4d/28/ee4d28cd-a465-1334-2863-efda9ea9669b/mzaf_8440807812349084607.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/6b/8c/5b/6b8c5bc2-cbf3-5d48-ac10-565dd728802b/13ABKIM00023.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Satisfaction","I Cant Get No Satisfaction"],
    },
    {
      name: "Paint It Black",
      artist: "The Rolling Stones",
      audio: {
        itunesId: 1440765582,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/82/a9/36/82a936f6-cc74-9df6-bf75-19c1483b8e5b/mzaf_1315194188082064730.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/29/b7/81/29b781e5-3773-c87e-c6a8-82581e53d270/13ABKIM00053.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Paint It, Black"],
    },
    {
      name: "Hey Jude",
      artist: "The Beatles",
      audio: {
        itunesId: 1441133277,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/08/f5/3d08f5d7-1e0a-99d9-1085-d50ecc972bb9/mzaf_1689604474306790314.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a6/8b/65/a68b657c-cac6-68e6-3bde-b79d58fbc795/18UMGIM30762.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Come Together",
      artist: "The Beatles",
      audio: {
        itunesId: 1441164430,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/26/65/7c/26657c20-9fec-56d6-55ff-61a76996f19b/mzaf_6128091568231335556.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/df/db/61/dfdb615d-47f8-06e9-9533-b96daccc029f/18UMGIM31076.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Like a Rolling Stone",
      artist: "Bob Dylan",
      audio: {
        itunesId: 201281527,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/68/b1/a568b1af-ff36-c4c4-f8b4-f1ffe5484c3a/mzaf_7213634674974695928.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f8/ff/c0/f8ffc056-55b4-2033-657d-32492d1eea25/827969239926.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Purple Haze",
      artist: "Jimi Hendrix",
      audio: {
        itunesId: 344799464,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bf/ba/6a/bfba6aa6-40a8-f2f8-8246-2e51041fb0cf/mzaf_10404999512672940742.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/53/e9/b9/53e9b9f0-97f4-aac7-ee5b-12c2f2007ad3/884977413878.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Comfortably Numb",
      artist: "Pink Floyd",
      audio: {
        itunesId: 1065976170,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/af/1b/39/af1b3957-d1d3-06c9-d547-633cb081b677/mzaf_3421307010114212683.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Another Brick in the Wall",
      artist: "Pink Floyd",
      audio: {
        itunesId: 1065975638,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8a/21/41/8a214193-f9e0-fbeb-aad5-6ca8b8420dbb/mzaf_2628810625325580575.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg/600x600bb.jpg",
      },
      alternatives: ["Another Brick in the Wall Part 2"],
    },
    {
      name: "We Will Rock You",
      artist: "Queen",
      audio: {
        itunesId: 6781081101,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/00/d6/93/00d69397-069a-bdf9-0d26-f57938f7a3e3/mzaf_10850117933157782438.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/15/c7/55/15c755bc-7603-3ce3-e243-e59f1f9863ea/602527724171.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Don't Stop Me Now",
      artist: "Queen",
      audio: {
        itunesId: 6781076300,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/31/40/50/3140509d-9cef-c30d-e43a-a378e4a54f7e/mzaf_11975090620603363209.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/28/a7/b028a7a4-9e6f-62fb-bce2-103a633449a9/602527717678.jpg/600x600bb.jpg",
      },
      alternatives: ["Dont Stop Me Now"],
    },
    {
      name: "Livin' on a Prayer",
      artist: "Bon Jovi",
      audio: {
        itunesId: 1422955211,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/15/30/75153020-b7c4-7958-8907-4aa1b965dc24/mzaf_2377504467597068152.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/40/16/3e/40163e24-6985-b785-d4ea-cbae07d74812/06UMGIM05422.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Living on a Prayer"],
    },
    {
      name: "Don't Stop Believin'",
      artist: "Journey",
      audio: {
        itunesId: 169003415,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/e9/54/0fe95410-dc38-8696-0259-f61d869e9fca/mzaf_13616088119456591905.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/71/2d/61/712d617d-f4a4-5904-1b11-d4b4b45c47c5/828768588925.jpg/600x600bb.jpg",
      },
      alternatives: ["Dont Stop Believing"],
    },
    {
      name: "Born to Run",
      artist: "Bruce Springsteen",
      audio: {
        itunesId: 1045058681,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7b/75/d7/7b75d7ab-1884-b4f1-2977-24baea23a75d/mzaf_2829269432544331189.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/a6/a6/53/a6a65331-d20b-53b5-766a-0c79c78f1e73/886445412307.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Baba O'Riley",
      artist: "The Who",
      audio: {
        itunesId: 1440815872,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/79/6f/90/796f90c2-53e0-ff1d-5390-950867f4c61e/mzaf_6971851313570303821.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/4e/d5/19/4ed519ca-3f8b-65ee-eb21-89d5c6a0b44e/00602547140265.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Teenage Wasteland"],
    },
    {
      name: "Smoke on the Water",
      artist: "Deep Purple",
      audio: {
        itunesId: 1099335223,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2a/94/17/2a941713-19fc-1f9c-05ac-ed94771785db/mzaf_15446383104230611946.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/09/70/d0/0970d0fa-a46d-049b-125c-d131171fce1c/603497877393.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Paranoid",
      artist: "Black Sabbath",
      audio: {
        itunesId: 785232521,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/be/9d/07/be9d07a7-0e2b-7973-a503-87e12c564d22/mzaf_11577128408735924283.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/be/27/91/be279120-2285-16c6-c7ba-9d6643d4a948/075992732727.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Enter Sandman",
      artist: "Metallica",
      audio: {
        itunesId: 1572051818,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/8a/fc/538afc1c-b9cd-24ab-b401-2fa8c81abc46/mzaf_3160131754964321707.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2e/94/95/2e9495d7-dfe3-ddc8-87ef-6ef797a60218/850007452056.png/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Nothing Else Matters",
      artist: "Metallica",
      audio: {
        itunesId: 1572046444,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/3d/f7/d43df7ae-a9fc-6f17-cee8-46c20348bdd3/mzaf_5684199236885023822.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/9e/80/1b/9e801b06-67fa-0990-2d15-85480ad3cd46/850007452025.png/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Welcome to the Jungle",
      artist: "Guns N' Roses",
      audio: {
        itunesId: 1377813288,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/60/0d/c5/600dc586-7fcc-f435-26be-751ad11c7692/mzaf_4053810104755384420.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a0/4d/c4/a04dc484-03cc-02aa-fa82-5334fcb4bc16/18UMGIM24878.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "November Rain",
      artist: "Guns N' Roses",
      audio: {
        itunesId: 1440896193,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/6b/0c/676b0cc6-2f6e-555a-b4f1-a514ab21adb4/mzaf_10772491023997849447.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/6a/e2/1f/6ae21fa9-c897-3be1-2967-50eefae22b93/06UMGIM05041.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Dream On",
      artist: "Aerosmith",
      audio: {
        itunesId: 1658644941,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f8/96/43/f89643b7-3efa-9f43-0a78-394abf12864b/mzaf_3399344087154345151.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e2/87/d9/e287d987-7b92-7749-737f-b5b8a6913f88/22UM1IM38560.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Free Bird",
      artist: "Lynyrd Skynyrd",
      audio: {
        itunesId: 1423285462,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8b/f3/20/8bf3209b-c5ce-55fa-1320-b915e1cc9d7b/mzaf_17498709224846484637.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/80/dc/13/80dc136a-ba3d-a13e-f2ce-5c3c43960efe/06UMGIM04103.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Sweet Home Alabama",
      artist: "Lynyrd Skynyrd",
      audio: {
        itunesId: 1413948381,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3c/6d/b5/3c6db5f7-9d5f-0207-f0ae-c64a70ffd186/mzaf_17818188901638567993.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cc/ff/39/ccff392e-ec9d-1ffd-6c1b-d21978bca939/06UMGIM02061.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Wonderwall",
      artist: "Oasis",
      audio: {
        itunesId: 1517447333,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/16/93/ab16933c-6203-3db9-9da9-513ff1c8496d/mzaf_16993612140334549994.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/04/92/e0/0492e08b-cbcc-9969-9ad6-8f5a0888068c/5051961007107.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Mr. Brightside",
      artist: "The Killers",
      audio: {
        itunesId: 1440891171,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/a0/30/c3a03008-17c5-aa29-6c6a-5e757ccdbaa5/mzaf_6073120660767081787.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/64/9c/11649c80-2066-dba8-77a9-df7eecae26c1/17UM1IM06937.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Mister Brightside"],
    },
    {
      name: "Seven Nation Army",
      artist: "The White Stripes",
      audio: {
        itunesId: 1533513537,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/2d/58/fe2d587f-6344-3fb3-43f7-d318a6253dcc/mzaf_16825320951570507954.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/07/25/09/0725098a-09f4-f240-e551-94384a590371/886448799009.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Under the Bridge",
      artist: "Red Hot Chili Peppers",
      audio: {
        itunesId: 945581840,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9b/5b/76/9b5b76af-214c-82c9-2dae-5971e3bb25ba/mzaf_12325461313798845398.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/2b/56/2b2b564c-e21e-bd40-a8cf-cb47dedcb7df/093624932147.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Californication",
      artist: "Red Hot Chili Peppers",
      audio: {
        itunesId: 945575413,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fc/1a/01/fc1a01fe-375d-5cb2-93ef-55a693524abe/mzaf_6269587594887308656.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/4c/86/1d/4c861dab-5428-f3b7-8068-82bb69db5e89/093624932130.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Zombie",
      artist: "The Cranberries",
      audio: {
        itunesId: 1828830887,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/35/bb/65/35bb6532-1abe-59e4-9ced-8bee2742ea24/mzaf_15102830936602294569.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a3/77/a3/a377a309-8e52-f787-2250-2b34d320bf7b/25UMGIM64146.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Creep",
      artist: "Radiohead",
      audio: {
        itunesId: 1097862231,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/07/a1/9107a13f-9179-34a9-89d6-a9569777195c/mzaf_9360083878255871917.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/a4/ec/78a4ec7b-c6d6-c9c8-441b-660486e56a89/634904077969.png/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Basket Case",
      artist: "Green Day",
      audio: {
        itunesId: 1160082180,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/2b/fe/d32bfe59-ce6f-2130-7445-589be60c4b17/mzaf_14529423277593289725.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/88/83/e7/8883e74b-1b7c-0725-09de-21e4e00d54b5/093624915713.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Boulevard of Broken Dreams",
      artist: "Green Day",
      audio: {
        itunesId: 1161539476,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/46/9a/fb/469afb85-6a00-c96d-c235-949baa7ce758/mzaf_8692192130778653752.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0e/17/f0/0e17f011-aadf-d4d1-1c7e-b61ce39f968b/093624947301.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "In the End",
      artist: "Linkin Park",
      audio: {
        itunesId: 528437613,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/ad/c0/0cadc05e-846a-b090-c7e9-6017df2e0ab5/mzaf_1775739195432502696.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/f0/31/b2/f031b2b2-bcf0-6102-426f-e0b2c7437415/dj.vrgpwamf.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Numb",
      artist: "Linkin Park",
      audio: {
        itunesId: 1668485735,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/00/ea/16/00ea1695-8ee1-ebaa-79b0-d8d56e0dda5f/mzaf_16900478597778225676.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/bb/66/49/bb664991-467a-4e91-120c-17808b222eb9/093624856634_01.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Everlong",
      artist: "Foo Fighters",
      audio: {
        itunesId: 362133505,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/35/25/c7/3525c700-8776-5b4d-fdd2-7754b26c7fbf/mzaf_10256655135081434791.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/68/f5/86/68f586ca-a375-9965-a864-9e227e77ef5b/884977570328.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Black",
      artist: "Pearl Jam",
      audio: {
        itunesId: 425465351,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/98/a4/a798a4a2-dc88-1dcc-8afa-c14998734b1c/mzaf_8383293445281438560.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e0/e1/7c/e0e17cf0-62e5-6312-f3df-2462960cc8f1/884977724745.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Jump",
      artist: "Van Halen",
      audio: {
        itunesId: 976832495,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/fa/f1/89faf128-b7de-808a-6893-4fc730dcfbe4/mzaf_10903024022773138434.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/79/98/f7/7998f761-20e0-aa8e-4fb2-190062af1638/603497894161.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Eye of the Tiger",
      artist: "Survivor",
      audio: {
        itunesId: 254685026,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/fa/9e/fefa9edd-c023-4d1c-1012-08bfb0ec69e6/mzaf_4651653238471209843.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f9/02/8f/f9028f63-7a55-235e-f789-1e8946430fa2/614223201122.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Kashmir",
      artist: "Led Zeppelin",
      audio: {
        itunesId: 580708059,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/3e/53/0f3e5399-7fe8-7831-dc72-13498e72cf9c/mzaf_3019794265282233519.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/82/6c/5d/826c5d66-67b7-62f2-4d78-dd3c7b415e08/dj.pifhrvpa.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Rock and Roll All Nite",
      artist: "KISS",
      audio: {
        itunesId: 1440854356,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ac/db/cc/acdbcceb-d067-058c-70a0-e6c84c3f3bdb/mzaf_4893608575402832057.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/82/dc/5a82dc38-bbaf-0444-a928-5e851bd07d78/14UMGIM16164.rgb.jpg/600x600bb.jpg",
      },
      alternatives: ["Rock and Roll All Night"],
    },
    {
      name: "Thunderstruck",
      artist: "AC/DC",
      audio: {
        itunesId: 575998661,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/cb/bb/11cbbbcc-49f3-11e2-cbe9-9f8c02ce390f/mzaf_13150709707479713449.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/bb/a2/f0/bba2f0d7-4d9e-c617-d49e-3ae02fd5d440/dj.xbkfgllk.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Africa",
      artist: "Toto",
      audio: {
        itunesId: 185717604,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bb/3d/07/bb3d07a3-b3af-2c99-5c9f-eb72796268c2/mzaf_11871467005041854011.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/69/ce/d2/69ced240-07a7-2a04-bbab-2afbacf30809/074643772822.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
    {
      name: "Losing My Religion",
      artist: "R.E.M.",
      audio: {
        itunesId: 1422693816,
        previewUrl:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/06/ee/70/06ee70ca-c0f6-783c-1935-e0be0f3228d4/mzaf_1437283987200939868.plus.aac.p.m4a",
        artworkUrl:
          "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d4/9c/f6/d49cf63f-a412-5737-9392-1576c297b475/00888072396272.rgb.jpg/600x600bb.jpg",
      },
      alternatives: [],
    },
  ],
};

const TimesTablesCategory: CategoryMetadata = {
  name: "Times Tables",
  folder: "times-tables",
  examples: [
    {
      name: "18",
      text: "2 x 9",
      alternatives: [],
    },
    {
      name: "72",
      text: "8 x 9",
      alternatives: [],
    },
    {
      name: "22",
      text: "2 x 11",
      alternatives: [],
    },
    {
      name: "66",
      text: "6 x 11",
      alternatives: [],
    },
    {
      name: "35",
      text: "5 x 7",
      alternatives: [],
    },
    {
      name: "55",
      text: "5 x 11",
      alternatives: [],
    },
    {
      name: "30",
      text: "3 x 10",
      alternatives: [],
    },
    {
      name: "90",
      text: "9 x 10",
      alternatives: [],
    },
    {
      name: "24",
      text: "4 x 6",
      alternatives: [],
    },
    {
      name: "48",
      text: "4 x 12",
      alternatives: [],
    },
    {
      name: "9",
      text: "1 x 9",
      alternatives: [],
    },
    {
      name: "6",
      text: "2 x 3",
      alternatives: [],
    },
    {
      name: "27",
      text: "3 x 9",
      alternatives: [],
    },
    {
      name: "110",
      text: "10 x 11",
      alternatives: [],
    },
    {
      name: "32",
      text: "4 x 8",
      alternatives: [],
    },
    {
      name: "14",
      text: "2 x 7",
      alternatives: [],
    },
    {
      name: "25",
      text: "5 x 5",
      alternatives: [],
    },
    {
      name: "60",
      text: "6 x 10",
      alternatives: [],
    },
    {
      name: "28",
      text: "4 x 7",
      alternatives: [],
    },
    {
      name: "20",
      text: "4 x 5",
      alternatives: [],
    },
    {
      name: "6",
      text: "1 x 6",
      alternatives: [],
    },
    {
      name: "16",
      text: "2 x 8",
      alternatives: [],
    },
    {
      name: "12",
      text: "3 x 4",
      alternatives: [],
    },
    {
      name: "44",
      text: "4 x 11",
      alternatives: [],
    },
    {
      name: "21",
      text: "3 x 7",
      alternatives: [],
    },
    {
      name: "72",
      text: "6 x 12",
      alternatives: [],
    },
    {
      name: "36",
      text: "6 x 6",
      alternatives: [],
    },
    {
      name: "30",
      text: "5 x 6",
      alternatives: [],
    },
    {
      name: "11",
      text: "1 x 11",
      alternatives: [],
    },
    {
      name: "24",
      text: "3 x 8",
      alternatives: [],
    },
    {
      name: "144",
      text: "12 x 12",
      alternatives: [],
    },
    {
      name: "18",
      text: "3 x 6",
      alternatives: [],
    },
    {
      name: "63",
      text: "7 x 9",
      alternatives: [],
    },
    {
      name: "8",
      text: "2 x 4",
      alternatives: [],
    },
    {
      name: "56",
      text: "7 x 8",
      alternatives: [],
    },
    {
      name: "8",
      text: "1 x 8",
      alternatives: [],
    },
  ],
};

const PokemonCategory: CategoryMetadata = {
  name: "Pokemon",
  folder: "pokemon",
  examples: [
    {
      name: "Pikachu",
      image: "pikachu.png",
      alternatives: [],
    },
    {
      name: "Charizard",
      image: "charizard.png",
      alternatives: [],
    },
    {
      name: "Mewtwo",
      image: "mewtwo.png",
      alternatives: [],
    },
    {
      name: "Mew",
      image: "mew.png",
      alternatives: [],
    },
    {
      name: "Blastoise",
      image: "blastoise.png",
      alternatives: [],
    },
    {
      name: "Venusaur",
      image: "venusaur.png",
      alternatives: [],
    },
    {
      name: "Squirtle",
      image: "squirtle.png",
      alternatives: [],
    },
    {
      name: "Bulbasaur",
      image: "bulbasaur.png",
      alternatives: [],
    },
    {
      name: "Charmander",
      image: "charmander.png",
      alternatives: [],
    },
    {
      name: "Eevee",
      image: "eevee.png",
      alternatives: [],
    },
    {
      name: "Jigglypuff",
      image: "jigglypuff.png",
      alternatives: [],
    },
    {
      name: "Raichu",
      image: "raichu.png",
      alternatives: [],
    },
    {
      name: "Pidgey",
      image: "pidgey.png",
      alternatives: [],
    },
    {
      name: "Rattata",
      image: "rattata.png",
      alternatives: [],
    },
    {
      name: "Zubat",
      image: "zubat.png",
      alternatives: [],
    },
    {
      name: "Magikarp",
      image: "magikarp.png",
      alternatives: [],
    },
    {
      name: "Onix",
      image: "onix.png",
      alternatives: [],
    },
    {
      name: "Geodude",
      image: "geodude.png",
      alternatives: [],
    },
    {
      name: "Gastly",
      image: "gastly.png",
      alternatives: [],
    },
    {
      name: "Clefairy",
      image: "clefairy.png",
      alternatives: [],
    },
    {
      name: "Charmeleon",
      image: "charmeleon.png",
      alternatives: [],
    },
    {
      name: "Ivysaur",
      image: "ivysaur.png",
      alternatives: [],
    },
    {
      name: "Wartortle",
      image: "wartortle.png",
      alternatives: [],
    },
    {
      name: "Vaporeon",
      image: "vaporeon.png",
      alternatives: [],
    },
    {
      name: "Jolteon",
      image: "jolteon.png",
      alternatives: [],
    },
    {
      name: "Flareon",
      image: "flareon.png",
      alternatives: [],
    },
    {
      name: "Dragonite",
      image: "dragonite.png",
      alternatives: [],
    },
    {
      name: "Dragonair",
      image: "dragonair.png",
      alternatives: [],
    },
    {
      name: "Dratini",
      image: "dratini.png",
      alternatives: [],
    },
    {
      name: "Vulpix",
      image: "vulpix.png",
      alternatives: [],
    },
    {
      name: "Ponyta",
      image: "ponyta.png",
      alternatives: [],
    },
    {
      name: "Slowpoke",
      image: "slowpoke.png",
      alternatives: [],
    },
    {
      name: "Oddish",
      image: "oddish.png",
      alternatives: [],
    },
    {
      name: "Weedle",
      image: "weedle.png",
      alternatives: [],
    },
    {
      name: "Caterpie",
      image: "caterpie.png",
      alternatives: [],
    },
    {
      name: "Exeggcute",
      image: "exeggcute.png",
      alternatives: [],
    },
    {
      name: "Staryu",
      image: "staryu.png",
      alternatives: [],
    },
    {
      name: "Goldeen",
      image: "goldeen.png",
      alternatives: [],
    },
    {
      name: "Horsea",
      image: "horsea.png",
      alternatives: [],
    },
    {
      name: "Shellder",
      image: "shellder.png",
      alternatives: [],
    },
    {
      name: "Krabby",
      image: "krabby.png",
      alternatives: [],
    },
    {
      name: "Drowzee",
      image: "drowzee.png",
      alternatives: [],
    },
    {
      name: "Koffing",
      image: "koffing.png",
      alternatives: [],
    },
    {
      name: "Grimer",
      image: "grimer.png",
      alternatives: [],
    },
    {
      name: "Paras",
      image: "paras.png",
      alternatives: [],
    },
    {
      name: "Doduo",
      image: "doduo.png",
      alternatives: [],
    },
    {
      name: "Rhyhorn",
      image: "rhyhorn.png",
      alternatives: [],
    },
    {
      name: "Sandshrew",
      image: "sandshrew.png",
      alternatives: [],
    },
    {
      name: "Voltorb",
      image: "voltorb.png",
      alternatives: [],
    },
    {
      name: "Magnemite",
      image: "magnemite.png",
      alternatives: [],
    },
  ],
};

const BroadwayShowsCategory: CategoryMetadata = {
  name: "Broadway shows",
  folder: "broadway-shows",
  examples: [
    {
      name: "The Lion King",
      image: "the-lion-king.png",
      alternatives: [],
    },
    {
      name: "Aladdin",
      image: "aladdin.jpg",
      alternatives: [],
    },
    {
      name: "Beauty and the Beast",
      image: "beauty-and-the-beast.jpg",
      alternatives: [],
    },
    {
      name: "Frozen",
      image: "frozen.jpg",
      alternatives: [],
    },
    {
      name: "Hamilton",
      image: "hamilton.png",
      alternatives: [],
    },
    {
      name: "Wicked",
      image: "wicked.png",
      alternatives: [],
    },
    {
      name: "Phantom of the Opera",
      image: "phantom-of-the-opera.jpg",
      alternatives: [],
    },
    {
      name: "Les Misérables",
      image: "les-misérables.jpg",
      alternatives: [],
    },
    {
      name: "Cats",
      image: "cats.jpg",
      alternatives: [],
    },
    {
      name: "The Sound of Music",
      image: "the-sound-of-music.jpg",
      alternatives: [],
    },
    {
      name: "Rent",
      image: "rent.png",
      alternatives: [],
    },
    {
      name: "Book of Mormon",
      image: "book-of-mormon.jpg",
      alternatives: [],
    },
    {
      name: "Dear Evan Hansen",
      image: "dear-evan-hansen.jpg",
      alternatives: [],
    },
    {
      name: "Mean Girls",
      image: "mean-girls.jpg",
      alternatives: [],
    },
    {
      name: "Legally Blonde",
      image: "legally-blonde.jpg",
      alternatives: [],
    },
    {
      name: "Shrek the Musical",
      image: "shrek-the-musical.jpg",
      alternatives: [],
    },
    {
      name: "Moulin Rouge",
      image: "moulin-rouge.jpg",
      alternatives: [],
    },
    {
      name: "Hairspray",
      image: "hairspray.jpg",
      alternatives: [],
    },
    {
      name: "Jersey Boys",
      image: "jersey-boys.jpg",
      alternatives: [],
    },
    {
      name: "Six",
      image: "six.jpg",
      alternatives: [],
    },
    {
      name: "Hadestown",
      image: "hadestown.jpg",
      alternatives: [],
    },
    {
      name: "Spring Awakening",
      image: "spring-awakening.jpg",
      alternatives: [],
    },
    {
      name: "Avenue Q",
      image: "avenue-q.jpg",
      alternatives: [],
    },
    {
      name: "Beetlejuice",
      image: "beetlejuice.jpg",
      alternatives: [],
    },
    {
      name: "Matilda",
      image: "matilda.jpg",
      alternatives: [],
    },
    {
      name: "Into the Woods",
      image: "into-the-woods.png",
      alternatives: [],
    },
    {
      name: "Jesus Christ Superstar",
      image: "jesus-christ-superstar.jpg",
      alternatives: [],
    },
    {
      name: "Sweeney Todd",
      image: "sweeney-todd.jpg",
      alternatives: [],
    },
    {
      name: "The Color Purple",
      image: "the-color-purple.jpg",
      alternatives: [],
    },
    {
      name: "Waitress",
      image: "waitress.jpg",
      alternatives: [],
    },
    {
      name: "Kinky Boots",
      image: "kinky-boots.jpg",
      alternatives: [],
    },
    {
      name: "Anastasia",
      image: "anastasia.jpg",
      alternatives: [],
    },
    {
      name: "Heathers",
      image: "heathers.jpg",
      alternatives: [],
    },
    {
      name: "Spamalot",
      image: "spamalot.jpg",
      alternatives: [],
    },
    {
      name: "Fun Home",
      image: "fun-home.jpg",
      alternatives: [],
    },
    {
      name: "Next to Normal",
      image: "next-to-normal.jpg",
      alternatives: [],
    },
    {
      name: "Parade",
      image: "parade.jpg",
      alternatives: [],
    },
    {
      name: "Once",
      image: "once.jpg",
      alternatives: [],
    },
    {
      name: "Company",
      image: "company.jpg",
      alternatives: [],
    },
    {
      name: "Evita",
      image: "evita.jpg",
      alternatives: [],
    },
    {
      name: "Joseph and the Technicolor Dreamcoat",
      image: "joseph-and-the-amazing-technicolor-dreamcoat.jpg",
      alternatives: [],
    },
    {
      name: "A Chorus Line",
      image: "a-chorus-line.jpg",
      alternatives: [],
    },
    {
      name: "Fiddler on the Roof",
      image: "fiddler-on-the-roof.jpg",
      alternatives: [],
    },
    {
      name: "My Fair Lady",
      image: "my-fair-lady.jpg",
      alternatives: [],
    },
    {
      name: "Oklahoma!",
      image: "oklahoma.jpg",
      alternatives: [],
    },
    {
      name: "Hello, Dolly!",
      image: "hello-dolly.jpg",
      alternatives: [],
    },
    {
      name: "Oliver!",
      image: "oliver.jpg",
      alternatives: [],
    },
    {
      name: "Chicago",
      image: "chicago.jpg",
      alternatives: [],
    },
    {
      name: "West Side Story",
      image: "west-side-story.jpg",
      alternatives: [],
    },
  ],
};

const DisneyCharactersCategory: CategoryMetadata = {
  name: "Disney characters",
  folder: "disney-characters",
  examples: [
    {
      name: "Mickey Mouse",
      image: "mickey-mouse.jpg",
      alternatives: [],
    },
    {
      name: "Minnie Mouse",
      image: "minnie-mouse.jpg",
      alternatives: [],
    },
    {
      name: "Ariel",
      image: "ariel.jpg",
      alternatives: [],
    },
    {
      name: "Belle",
      image: "belle.jpg",
      alternatives: [],
    },
    {
      name: "Cinderella",
      image: "cinderella.jpg",
      alternatives: [],
    },
    {
      name: "Elsa",
      image: "elsa.jpg",
      alternatives: [],
    },
    {
      name: "Anna",
      image: "anna.jpg",
      alternatives: [],
    },
    {
      name: "Snow White",
      image: "snow-white.jpg",
      alternatives: [],
    },
    {
      name: "Jasmine",
      image: "jasmine.jpg",
      alternatives: [],
    },
    {
      name: "Mulan",
      image: "mulan.jpg",
      alternatives: [],
    },
    {
      name: "Pocahontas",
      image: "pocahontas.jpg",
      alternatives: [],
    },
    {
      name: "Rapunzel",
      image: "rapunzel.jpg",
      alternatives: [],
    },
    {
      name: "Tiana",
      image: "tiana.jpg",
      alternatives: [],
    },
    {
      name: "Moana",
      image: "moana.jpg",
      alternatives: [],
    },
    {
      name: "Aurora",
      image: "aurora.jpeg",
      alternatives: [],
    },
    {
      name: "Donald Duck",
      image: "donald-duck.png",
      alternatives: [],
    },
    {
      name: "Goofy",
      image: "goofy.jpg",
      alternatives: [],
    },
    {
      name: "Pluto",
      image: "pluto.png",
      alternatives: [],
    },
    {
      name: "Simba",
      image: "simba.jpg",
      alternatives: [],
    },
    {
      name: "Stitch",
      image: "stitch.jpg",
      alternatives: [],
    },
    {
      name: "Olaf",
      image: "olaf.jpg",
      alternatives: [],
    },
    {
      name: "Genie",
      image: "genie.jpg",
      alternatives: [],
    },
    {
      name: "Aladdin",
      image: "aladdin.jpg",
      alternatives: [],
    },
    {
      name: "Beast",
      image: "beast.jpg",
      alternatives: [],
    },
    {
      name: "Captain Hook",
      image: "captain-hook.jpg",
      alternatives: [],
    },
    {
      name: "Tinker Bell",
      image: "tinker-bell.jpg",
      alternatives: [],
    },
    {
      name: "Peter Pan",
      image: "peter-pan.jpg",
      alternatives: [],
    },
    {
      name: "Timon",
      image: "timon.jpg",
      alternatives: [],
    },
    {
      name: "Pumbaa",
      image: "pumbaa.jpg",
      alternatives: [],
    },
    {
      name: "Scar",
      image: "scar.jpg",
      alternatives: [],
    },
    {
      name: "Mufasa",
      image: "mufasa.jpg",
      alternatives: [],
    },
    {
      name: "Nala",
      image: "nala.jpg",
      alternatives: [],
    },
    {
      name: "Fairy Godmother",
      image: "fairy-godmother.jpg",
      alternatives: [],
    },
    {
      name: "Gaston",
      image: "gaston.jpg",
      alternatives: [],
    },
    {
      name: "Jafar",
      image: "jafar.jpg",
      alternatives: [],
    },
    {
      name: "Hades",
      image: "hades.jpg",
      alternatives: [],
    },
    {
      name: "Hercules",
      image: "hercules.jpg",
      alternatives: [],
    },
    {
      name: "Tarzan",
      image: "tarzan.jpg",
      alternatives: [],
    },
    {
      name: "Chip and Dale",
      image: "chip-and-dale.jpg",
      alternatives: [],
    },
    {
      name: "Merida",
      image: "merida.jpg",
      alternatives: [],
    },
    {
      name: "Lilo",
      image: "lilo.jpg",
      alternatives: [],
    },
    {
      name: "Kristoff",
      image: "kristoff.jpg",
      alternatives: [],
    },
    {
      name: "Sven",
      image: "sven.jpg",
      alternatives: [],
    },
    {
      name: "Jane",
      image: "jane.jpg",
      alternatives: [],
    },
    {
      name: "Wendy",
      image: "wendy.jpg",
      alternatives: [],
    },
    {
      name: "Abu",
      image: "abu.jpg",
      alternatives: [],
    },
    {
      name: "Phil",
      image: "phil.jpg",
      alternatives: [],
    },
    {
      name: "Megara",
      image: "megara.jpg",
      alternatives: [],
    },
  ],
};

const KitchenGadgetsCategory: CategoryMetadata = {
  name: "Kitchen gadgets",
  folder: "kitchen-gadgets",
  examples: [
    {
      name: "Microwave",
      image: "microwave.jpg",
      alternatives: [],
    },
    {
      name: "Blender",
      image: "blender.jpg",
      alternatives: [],
    },
    {
      name: "Cutting board",
      image: "cutting-board.jpg",
      alternatives: [],
    },
    {
      name: "Spatula",
      image: "spatula.jpg",
      alternatives: [],
    },
    {
      name: "Can opener",
      image: "can-opener.jpg",
      alternatives: [],
    },
    {
      name: "Bottle opener",
      image: "bottle-opener.jpg",
      alternatives: [],
    },
    {
      name: "Measuring cups",
      image: "measuring-cups.jpg",
      alternatives: [],
    },
    {
      name: "Measuring spoons",
      image: "measuring-spoons.jpg",
      alternatives: [],
    },
    {
      name: "Whisk",
      image: "whisk.jpg",
      alternatives: [],
    },
    {
      name: "Tongs",
      image: "tongs.jpg",
      alternatives: [],
    },
    {
      name: "Oven mitts",
      image: "oven-mitts.jpg",
      alternatives: [],
    },
    {
      name: "Colander",
      image: "colander.jpg",
      alternatives: [],
    },
    {
      name: "Strainer",
      image: "strainer.jpg",
      alternatives: [],
    },
    {
      name: "Baking sheet",
      image: "baking-sheet.jpg",
      alternatives: [],
    },
    {
      name: "Muffin tin",
      image: "muffin-tin.jpg",
      alternatives: [],
    },
    {
      name: "Potato peeler",
      image: "potato-peeler.jpg",
      alternatives: [],
    },
    {
      name: "Pizza cutter",
      image: "pizza-cutter.jpg",
      alternatives: [],
    },
    {
      name: "Ice cream scoop",
      image: "ice-cream-scoop.jpg",
      alternatives: [],
    },
    {
      name: "Funnel",
      image: "funnel.jpg",
      alternatives: [],
    },
    {
      name: "Cast iron pan",
      image: "cast-iron-pan.jpg",
      alternatives: [],
    },
    {
      name: "Food processor",
      image: "food-processor.jpg",
      alternatives: [],
    },
    {
      name: "Stand mixer",
      image: "stand-mixer.jpg",
      alternatives: [],
    },
    {
      name: "Hand mixer",
      image: "hand-mixer.jpg",
      alternatives: [],
    },
    {
      name: "Slow cooker",
      image: "slow-cooker.jpg",
      alternatives: [],
    },
    {
      name: "Rice cooker",
      image: "rice-cooker.jpg",
      alternatives: [],
    },
    {
      name: "Air fryer",
      image: "air-fryer.jpg",
      alternatives: [],
    },
    {
      name: "Toaster oven",
      image: "toaster-oven.jpg",
      alternatives: [],
    },
    {
      name: "French press",
      image: "french-press.jpg",
      alternatives: [],
    },
    {
      name: "Coffee grinder",
      image: "coffee-grinder.jpg",
      alternatives: [],
    },
    {
      name: "Garlic press",
      image: "garlic-press.jpg",
      alternatives: [],
    },
    {
      name: "Kitchen shears",
      image: "kitchen-shears.jpg",
      alternatives: [],
    },
    {
      name: "Rolling pin",
      image: "rolling-pin.jpg",
      alternatives: [],
    },
    {
      name: "Cheese grater",
      image: "cheese-grater.jpg",
      alternatives: [],
    },
    {
      name: "Salad spinner",
      image: "salad-spinner.jpg",
      alternatives: [],
    },
    {
      name: "Digital thermometer",
      image: "digital-thermometer.jpg",
      alternatives: [],
    },
    {
      name: "Pressure cooker",
      image: "pressure-cookier.png",
      alternatives: [],
    },
    {
      name: "Juicer",
      image: "juicer.jpg",
      alternatives: [],
    },
    {
      name: "Immersion blender",
      image: "immersion-blender.jpg",
      alternatives: [],
    },
    {
      name: "Kitchen scale",
      image: "kitchen-scale.jpg",
      alternatives: [],
    },
    {
      name: "Meat tenderizer",
      image: "meat-tenderizer.jpg",
      alternatives: [],
    },
    {
      name: "Mortar and pestle",
      image: "mortar-and-pestle.jpg",
      alternatives: [],
    },
    {
      name: "Pastry brush",
      image: "pastry-brush.jpg",
      alternatives: [],
    },
    {
      name: "Splatter screen",
      image: "splatter-screen.jpg",
      alternatives: [],
    },
    {
      name: "Spice grinder",
      image: "spice-grinder.jpg",
      alternatives: [],
    },
    {
      name: "Mandoline slicer",
      image: "mandoline-slicer.jpg",
      alternatives: [],
    },
    {
      name: "Citrus zester",
      image: "citrus-zester.jpg",
      alternatives: [],
    },
    {
      name: "Egg separator",
      image: "egg-separator.jpg",
      alternatives: [],
    },
  ],
};

const MathCategory: CategoryMetadata = {
  name: "Math",
  folder: "math",
  examples: [
    {
      name: "12",
      text: "7 + 5",
      alternatives: [],
    },
    {
      name: "9",
      text: "18 - 9",
      alternatives: [],
    },
    {
      name: "25",
      text: "16 + 9",
      alternatives: [],
    },
    {
      name: "17",
      text: "39 - 22",
      alternatives: [],
    },
    {
      name: "26",
      text: "12 + 14",
      alternatives: [],
    },
    {
      name: "13",
      text: "30 - 17",
      alternatives: [],
    },
    {
      name: "40",
      text: "22 + 18",
      alternatives: [],
    },
    {
      name: "24",
      text: "57 - 33",
      alternatives: [],
    },
    {
      name: "24",
      text: "68 - 44",
      alternatives: [],
    },
    {
      name: "42",
      text: "6 × 7",
      alternatives: [],
    },
    {
      name: "72",
      text: "8 × 9",
      alternatives: [],
    },
    {
      name: "56",
      text: "7 × 8",
      alternatives: [],
    },
    {
      name: "54",
      text: "9 × 6",
      alternatives: [],
    },
    {
      name: "40",
      text: "8 × 5",
      alternatives: [],
    },
    {
      name: "36",
      text: "9 × 4",
      alternatives: [],
    },
    {
      name: "60",
      text: "5 × 12",
      alternatives: [],
    },
    {
      name: "36",
      text: "12 × 3",
      alternatives: [],
    },
    {
      name: "66",
      text: "6 × 11",
      alternatives: [],
    },
    {
      name: "121",
      text: "11 × 11",
      alternatives: [],
    },
    {
      name: "9",
      text: "45 ÷ 5",
      alternatives: [],
    },
    {
      name: "7",
      text: "56 ÷ 8",
      alternatives: [],
    },
    {
      name: "9",
      text: "81 ÷ 9",
      alternatives: [],
    },
    {
      name: "9",
      text: "90 ÷ 10",
      alternatives: [],
    },
    {
      name: "16",
      text: "64 ÷ 4",
      alternatives: [],
    },
    {
      name: "16",
      text: "48 ÷ 3",
      alternatives: [],
    },
    {
      name: "20",
      text: "120 ÷ 6",
      alternatives: [],
    },
    {
      name: "25",
      text: "50 ÷ 2",
      alternatives: [],
    },
    {
      name: "12",
      text: "84 ÷ 7",
      alternatives: [],
    },
    {
      name: "8",
      text: "96 ÷ 12",
      alternatives: [],
    },
    {
      name: "12",
      text: "144 ÷ 12",
      alternatives: [],
    },
    {
      name: "61",
      text: "25 + 36",
      alternatives: [],
    },
    {
      name: "41",
      text: "14 + 27",
      alternatives: [],
    },
    {
      name: "73",
      text: "41 + 32",
      alternatives: [],
    },
    {
      name: "75",
      text: "28 + 47",
      alternatives: [],
    },
    {
      name: "41",
      text: "15 + 26",
      alternatives: [],
    },
    {
      name: "51",
      text: "34 + 17",
      alternatives: [],
    },
    {
      name: "51",
      text: "23 + 28",
      alternatives: [],
    },
    {
      name: "52",
      text: "33 + 19",
      alternatives: [],
    },
    {
      name: "52",
      text: "100 - 48",
      alternatives: [],
    },
    {
      name: "35",
      text: "63 - 28",
      alternatives: [],
    },
    {
      name: "27",
      text: "72 - 45",
      alternatives: [],
    },
    {
      name: "29",
      text: "58 - 29",
      alternatives: [],
    },
    {
      name: "39",
      text: "95 - 56",
      alternatives: [],
    },
    {
      name: "46",
      text: "70 - 24",
      alternatives: [],
    },
    {
      name: "63",
      text: "82 - 19",
      alternatives: [],
    },
    {
      name: "52",
      text: "4 × 13",
      alternatives: [],
    },
    {
      name: "42",
      text: "3 × 14",
      alternatives: [],
    },
    {
      name: "11",
      text: "132 ÷ 12",
      alternatives: [],
    },
  ],
};

const JunkDrawerCategory: CategoryMetadata = {
  name: "Junk drawer",
  folder: "junk-drawer",
  examples: [
    {
      name: "Scissors",
      image: "scissors.jpg",
      alternatives: [],
    },
    {
      name: "Pens",
      image: "pens.jpg",
      alternatives: [],
    },
    {
      name: "Pencils",
      image: "pencils.jpg",
      alternatives: [],
    },
    {
      name: "Paper clips",
      image: "paper-clips.jpg",
      alternatives: [],
    },
    // {
    //   name: "AA batteries",
    //   image: "aa-batteries.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "AAA batteries",
    //   image: "aaa-batteries.jpg",
    //   alternatives: [],
    // },
    {
      name: "Old batteries",
      image: "old-batteries.jpg",
      alternatives: [],
    },
    {
      name: "Loose change",
      image: "loose-change.jpg",
      alternatives: [],
    },
    {
      name: "Post-it notes",
      image: "post-it-notes.jpg",
      alternatives: [],
    },
    {
      name: "Thumbtacks",
      image: "thumbtacks.jpg",
      alternatives: [],
    },
    {
      name: "USB cables",
      image: "usb-cables.jpg",
      alternatives: [],
    },
    {
      name: "Broken phone chargers",
      image: "broken-phone-chargers.jpg",
      alternatives: [],
    },
    {
      name: "Random keys",
      image: "random-keys.jpg",
      alternatives: [],
    },
    // {
    //   name: "Adhesive tape",
    //   image: "adhesive-tape.jpg",
    //   alternatives: [],
    // },
    {
      name: "Glue sticks",
      image: "glue-sticks.jpg",
      alternatives: [],
    },
    {
      name: "Safety pins",
      image: "safety-pins.jpg",
      alternatives: [],
    },
    {
      name: "Binder clips",
      image: "binder-clips.jpg",
      alternatives: [],
    },
    {
      name: "Rubber bands",
      image: "rubber-bands.jpg",
      alternatives: [],
    },
    {
      name: "Small flashlight",
      image: "small-flashlight.jpg",
      alternatives: [],
    },
    {
      name: "Matches",
      image: "matches.jpg",
      alternatives: [],
    },
    {
      name: "Lighters",
      image: "lighters.jpg",
      alternatives: [],
    },
    {
      name: "Screwdriver",
      image: "screwdriver.jpg",
      alternatives: [],
    },
    {
      name: "Bottle opener",
      image: "bottle-opener.jpg",
      alternatives: [],
    },
    {
      name: "Notepad",
      image: "notepad.jpg",
      alternatives: [],
    },
    {
      name: "Keychains",
      image: "keychains.jpg",
      alternatives: [],
    },
    {
      name: "Playing cards",
      image: "playing-cards.jpg",
      alternatives: [],
    },
    {
      name: "Flash drives",
      image: "flash-drives.jpg",
      alternatives: [],
    },
    {
      name: "Chip clips",
      image: "chip-clips.jpg",
      alternatives: [],
    },
    {
      name: "Old gift cards",
      image: "old-gift-cards.jpg",
      alternatives: [],
    },
    {
      name: "Twist ties",
      image: "twist-ties.jpg",
      alternatives: [],
    },
    {
      name: "Swiss army knife",
      image: "swiss-army-knife.jpg",
      alternatives: [],
    },
    {
      name: "Duct tape",
      image: "duct-tape.jpg",
      alternatives: [],
    },
    {
      name: "Plastic utensils",
      image: "plastic-utensils.jpg",
      alternatives: [],
    },
    {
      name: "Clothespins",
      image: "clothespins.jpg",
      alternatives: [],
    },
    {
      name: "Old receipts",
      image: "old-receipts.jpg",
      alternatives: [],
    },
    {
      name: "Expired coupons",
      image: "expired-coupons.jpg",
      alternatives: [],
    },
    {
      name: "Coasters",
      image: "coasters.jpg",
      alternatives: [],
    },
    {
      name: "Old magnets",
      image: "old-magnets.jpg",
      alternatives: [],
    },
    {
      name: "Old sunglasses",
      image: "old-sunglasses.jpg",
      alternatives: [],
    },
    // {
    //   name: "Pocket knife",
    //   image: "pocket-knife.jpg",
    //   alternatives: [],
    // },
    {
      name: "Coin purse",
      image: "coin-purse.jpg",
      alternatives: [],
    },
    {
      name: "Rubber gloves",
      image: "rubber-gloves.jpg",
      alternatives: [],
    },
    // {
    //   name: "Candle stubs",
    //   image: "candle-stubs.jpg",
    //   alternatives: [],
    // },
    {
      name: "Sticky tack",
      image: "sticky-tack.jpg",
      alternatives: [],
    },
    {
      name: "Twine",
      image: "twine.jpg",
      alternatives: [],
    },
    {
      name: "Spare buttons",
      image: "spare-buttons.jpg",
      alternatives: [],
    },
    {
      name: "Dried-out markers",
      image: "dried-out-markers.jpg",
      alternatives: [],
    },
    {
      name: "Allen wrenches",
      image: "allen-wrenches.jpg",
      alternatives: [],
    },
    {
      name: "Loose screws",
      image: "loose-screws.jpg",
      alternatives: [],
    },
    {
      name: "Spare fuses",
      image: "spare-fuses.jpg",
      alternatives: [],
    },
    {
      name: "Felt pads",
      image: "felt-pads.jpg",
      alternatives: [],
    },
    // {
    //   name: "Rubber stopper",
    //   image: "rubber-stopper.jpg",
    //   alternatives: [],
    // },
    {
      name: "Candles",
      image: "candles.jpg",
      alternatives: [],
    },
  ],
};

const LaundryCategory: CategoryMetadata = {
  name: "Laundry",
  folder: "laundry",
  examples: [
    {
      name: "Laundry detergent",
      image: "laundry-detergent.jpg",
      alternatives: [],
    },
    {
      name: "Washing machine",
      image: "washing-machine.jpg",
      alternatives: [],
    },
    {
      name: "Dryer",
      image: "dryer.jpg",
      alternatives: [],
    },
    {
      name: "Laundry basket",
      image: "laundry-basket.jpg",
      alternatives: [],
    },
    // {
    //   name: "Hamper",
    //   image: "hamper.jpg",
    //   alternatives: [],
    // },
    {
      name: "Dryer sheets",
      image: "dryer-sheets.jpg",
      alternatives: [],
    },
    {
      name: "Fabric softener",
      image: "fabric-softener.jpg",
      alternatives: [],
    },
    {
      name: "Iron",
      image: "iron.jpg",
      alternatives: [],
    },
    {
      name: "Ironing board",
      image: "ironing-board.jpg",
      alternatives: [],
    },
    {
      name: "Bleach",
      image: "bleach.jpg",
      alternatives: [],
    },
    // {
    //   name: "Stain remover",
    //   image: "stain-remover.jpg",
    //   alternatives: [],
    // },
    {
      name: "Lint roller",
      image: "lint-roller.jpg",
      alternatives: [],
    },
    {
      name: "Clothing hangers",
      image: "clothing-hangers.jpg",
      alternatives: [],
    },
    {
      name: "Detergent pods",
      image: "detergent-pods.jpg",
      alternatives: [],
    },
    {
      name: "Lint trap",
      image: "lint-trap.jpg",
      alternatives: [],
    },
    {
      name: "Clothespins",
      image: "clothespins.jpg",
      alternatives: [],
    },
    {
      name: "Drying rack",
      image: "drying-rack.jpg",
      alternatives: [],
    },
    {
      name: "Wrinkle releaser spray",
      image: "wrinkle-releaser-spray.jpg",
      alternatives: [],
    },
    {
      name: "Delicates bag",
      image: "delicates-bag.jpg",
      alternatives: [],
    },
    {
      name: "Mesh laundry bag",
      image: "mesh-laundry-bag.jpg",
      alternatives: [],
    },
    {
      name: "Steamer",
      image: "steamer.jpg",
      alternatives: [],
    },
    {
      name: "Color catcher sheets",
      image: "color-catcher-sheets.jpg",
      alternatives: [],
    },
    {
      name: "Wool dryer balls",
      image: "wool-dryer-balls.jpg",
      alternatives: [],
    },
    // {
    //   name: "Fabric refresher",
    //   image: "fabric-refresher.jpg",
    //   alternatives: [],
    // },
    {
      name: "Scent boosters",
      image: "scent-boosters.jpg",
      alternatives: [],
    },
    {
      name: "Dry cleaning bag",
      image: "dry-cleaning-bag.jpg",
      alternatives: [],
    },
    {
      name: "Soaking basin",
      image: "soaking-basin.jpg",
      alternatives: [],
    },
    {
      name: "Hand-wash soap",
      image: "hand-wash-soap.jpg",
      alternatives: [],
    },
    // {
    //   name: "Laundry sanitizer",
    //   image: "laundry-sanitizer.jpg",
    //   alternatives: [],
    // },
    {
      name: "Spot remover pen",
      image: "spot-remover-pen.jpg",
      alternatives: [],
    },
    {
      name: "Laundry marker",
      image: "laundry-marker.jpg",
      alternatives: [],
    },
    {
      name: "Clothes brush",
      image: "clothes-brush.jpg",
      alternatives: [],
    },
    {
      name: "Laundry scoop",
      image: "laundry-scoop.jpg",
      alternatives: [],
    },
    {
      name: "Folding board",
      image: "folding-board.jpg",
      alternatives: [],
    },
    {
      name: "Static guard",
      image: "static-guard.jpg",
      alternatives: [],
    },
    // {
    //   name: "Laundry basket wheels",
    //   image: "laundry-basket-wheels.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "Delicate detergent",
    //   image: "delicate-detergent.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "Baby detergent",
    //   image: "baby-detergent.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "Down detergent",
    //   image: "down-detergent.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "Starch spray",
    //   image: "starch-spray.jpg",
    //   alternatives: [],
    // },
    {
      name: "Laundry timer",
      image: "laundry-timer.jpg",
      alternatives: [],
    },
    {
      name: "Clothing repair kit",
      image: "clothing-repair-kit.jpg",
      alternatives: [],
    },
    {
      name: "Spare buttons",
      image: "spare-buttons.jpg",
      alternatives: [],
    },
    {
      name: "Detergent measuring cup",
      image: "detergent-measuring-cup.jpg",
      alternatives: [],
    },
    {
      name: "Terry cloth rags",
      image: "terry-cloth-rags.jpg",
      alternatives: [],
    },
    {
      name: "Clothing clips",
      image: "clothing-clips.jpg",
      alternatives: [],
    },
    {
      name: "Clothesline",
      image: "clothesline.jpg",
      alternatives: [],
    },
    {
      name: "Folded towels",
      image: "folded-towels.jpg",
      alternatives: [],
    },
  ],
};

const PopDivasCategory: CategoryMetadata = {
  name: "Pop divas",
  folder: "pop-divas",
  examples: [
    {
      name: "Taylor Swift",
      image: "taylor-swift.jpg",
      alternatives: [],
    },
    {
      name: "Beyoncé",
      image: "beyonce.jpg",
      alternatives: [],
    },
    {
      name: "Ariana Grande",
      image: "ariana-grande.jpg",
      alternatives: [],
    },
    {
      name: "Rihanna",
      image: "rihanna.jpg",
      alternatives: [],
    },
    {
      name: "Lady Gaga",
      image: "lady-gaga.jpg",
      alternatives: [],
    },
    {
      name: "Katy Perry",
      image: "katy-perry.jpg",
      alternatives: [],
    },
    {
      name: "Miley Cyrus",
      image: "miley-cyrus.jpg",
      alternatives: [],
    },
    {
      name: "Selena Gomez",
      image: "selena-gomez.jpg",
      alternatives: [],
    },
    {
      name: "Adele",
      image: "adele.jpg",
      alternatives: [],
    },
    {
      name: "Billie Eilish",
      image: "billie-eilish.jpg",
      alternatives: [],
    },
    {
      name: "Olivia Rodrigo",
      image: "olivia-rodrigo.jpg",
      alternatives: [],
    },
    {
      name: "Doja Cat",
      image: "doja-cat.jpg",
      alternatives: [],
    },
    {
      name: "Dua Lipa",
      image: "dua-lipa.jpg",
      alternatives: [],
    },
    {
      name: "Nicki Minaj",
      image: "nicki-minaj.jpg",
      alternatives: [],
    },
    {
      name: "Lizzo",
      image: "lizzo.jpg",
      alternatives: [],
    },
    {
      name: "Madonna",
      image: "madonna.jpg",
      alternatives: [],
    },
    {
      name: "Mariah Carey",
      image: "mariah-carey.jpg",
      alternatives: [],
    },
    {
      name: "Whitney Houston",
      image: "whitney-houston.jpg",
      alternatives: [],
    },
    {
      name: "Britney Spears",
      image: "britney-spears.jpg",
      alternatives: [],
    },
    {
      name: "Christina Aguilera",
      image: "christina-aguilera.jpg",
      alternatives: [],
    },
    {
      name: "Celine Dion",
      image: "celine-dion.jpg",
      alternatives: [],
    },
    {
      name: "Jennifer Lopez",
      image: "jennifer-lopez.jpg",
      alternatives: [],
    },
    {
      name: "Shakira",
      image: "shakira.jpg",
      alternatives: [],
    },
    {
      name: "Pink",
      image: "pink.jpg",
      alternatives: [],
    },
    {
      name: "Halsey",
      image: "halsey.jpg",
      alternatives: [],
    },
    {
      name: "Kesha",
      image: "kesha.jpg",
      alternatives: [],
    },
    {
      name: "Demi Lovato",
      image: "demi-lovato.jpg",
      alternatives: [],
    },
    {
      name: "Camila Cabello",
      image: "camila-cabello.jpg",
      alternatives: [],
    },
    {
      name: "Avril Lavigne",
      image: "avril-lavigne.jpg",
      alternatives: [],
    },
    {
      name: "Sia",
      image: "sia.jpg",
      alternatives: [],
    },
    {
      name: "Alicia Keys",
      image: "alicia-keys.jpg",
      alternatives: [],
    },
    {
      name: "Janet Jackson",
      image: "janet-jackson.jpg",
      alternatives: [],
    },
    {
      name: "Fergie",
      image: "fergie.jpg",
      alternatives: [],
    },
    {
      name: "Ellie Goulding",
      image: "ellie-goulding.jpg",
      alternatives: [],
    },
    {
      name: "Hayley Williams",
      image: "hayley-williams.jpg",
      alternatives: [],
    },
    {
      name: "Florence Welch",
      image: "florence-welch.jpg",
      alternatives: [],
    },
    {
      name: "Janelle Monáe",
      image: "janelle-monae.jpg",
      alternatives: [],
    },
    {
      name: "Charli XCX",
      image: "charli-xcx.jpg",
      alternatives: [],
    },
    {
      name: "Grimes",
      image: "grimes.jpg",
      alternatives: [],
    },
    {
      name: "Chloe Bailey",
      image: "chloe-bailey.jpg",
      alternatives: [],
    },
    {
      name: "Jessie J",
      image: "jessie-j.jpg",
      alternatives: [],
    },
    {
      name: "Kylie Minogue",
      image: "kylie-minogue.jpg",
      alternatives: [],
    },
    {
      name: "Ashanti",
      image: "ashanti.jpg",
      alternatives: [],
    },
    {
      name: "Bonnie Tyler",
      image: "bonnie-tyler.jpg",
      alternatives: [],
    },
    {
      name: "Tinashe",
      image: "tinashe.jpg",
      alternatives: [],
    },
    {
      name: "Tove Lo",
      image: "tove-lo.jpg",
      alternatives: [],
    },
    {
      name: "Rosalía",
      image: "rosalia.jpg",
      alternatives: [],
    },
    {
      name: "Chappell Roan",
      image: "chappell-roan.jpg",
      alternatives: [],
    },
    {
      name: "Normani",
      image: "normani.jpg",
      alternatives: [],
    },
  ],
};

const ChicagoTouristStuffCategory: CategoryMetadata = {
  name: "Chicago Attractions",
  folder: "chicago-tourist-stuff",
  examples: [
    {
      name: "Cloud Gate (The Bean)",
      image: "cloud-gate-the-bean.jpg",
      alternatives: [],
    },
    {
      name: "Navy Pier",
      image: "navy-pier.jpg",
      alternatives: [],
    },
    {
      name: "Millennium Park",
      image: "millennium-park.jpg",
      alternatives: [],
    },
    {
      name: "Wrigley Field",
      image: "wrigley-field.jpg",
      alternatives: [],
    },
    {
      name: "The Magnificent Mile",
      image: "the-magnificent-mile.jpg",
      alternatives: [],
    },
    {
      name: "Shedd Aquarium",
      image: "shedd-aquarium.jpg",
      alternatives: [],
    },
    {
      name: "Field Museum",
      image: "field-museum.jpg",
      alternatives: [],
    },
    {
      name: "Art Institute of Chicago",
      image: "art-institute-of-chicago.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Riverwalk",
      image: "chicago-riverwalk.jpg",
      alternatives: [],
    },
    {
      name: "Buckingham Fountain",
      image: "buckingham-fountain.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Water Tower",
      image: "chicago-water-tower.jpg",
      alternatives: [],
    },
    {
      name: "Soldier Field",
      image: "soldier-field.jpg",
      alternatives: [],
    },
    {
      name: "Museum of Science and Industry",
      image: "museum-of-science-and-industry.jpg",
      alternatives: [],
    },
    {
      name: "Adler Planetarium",
      image: "adler-planetarium.jpg",
      alternatives: [],
    },
    {
      name: "Lincoln Park Zoo",
      image: "lincoln-park-zoo.jpg",
      alternatives: [],
    },
    {
      name: "Grant Park",
      image: "grant-park.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Theatre",
      image: "chicago-theatre.jpg",
      alternatives: [],
    },
    {
      name: "Architectural Boat Tour",
      image: "architectural-boat-tour.jpg",
      alternatives: [],
    },
    {
      name: "Maggie Daley Park",
      image: "maggie-daley-park.jpg",
      alternatives: [],
    },
    {
      name: "360 Chicago",
      image: "360-chicago.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Cultural Center",
      image: "chicago-cultural-center.jpg",
      alternatives: [],
    },
    {
      name: "Chicago History Museum",
      image: "chicago-history-museum.jpg",
      alternatives: [],
    },
    {
      name: "Second City",
      image: "second-city.jpg",
      alternatives: [],
    },
    {
      name: "Blue Man Group",
      image: "blue-man-group.jpg",
      alternatives: [],
    },
    {
      name: "Portillo's",
      image: "portillos.jpg",
      alternatives: [],
    },
    {
      name: "Garrett Popcorn",
      image: "garrett-popcorn.jpg",
      alternatives: [],
    },
    {
      name: "Gino's East",
      image: "ginos-east.jpg",
      alternatives: [],
    },
    {
      name: "Billy Goat Tavern",
      image: "billy-goat-tavern.jpg",
      alternatives: [],
    },
    // {
    //   name: "Chicago Hot Dog stands",
    //   image: "chicago-hot-dog-stands.jpg",
    //   alternatives: [],
    // },
    {
      name: "Ferris wheel at Navy Pier",
      image: "ferris-wheel-at-navy-pier.jpg",
      alternatives: [],
    },
    {
      name: "Brookfield Zoo",
      image: "brookfield-zoo.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Botanic Garden",
      image: "chicago-botanic-garden.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Lakefront Trail",
      image: "chicago-lakefront-trail.jpg",
      alternatives: [],
    },
    {
      name: "The 606 Trail",
      image: "the-606-trail.jpg",
      alternatives: [],
    },
    {
      name: "ChinaTown Square",
      image: "chinatown-square.jpg",
      alternatives: [],
    },
    // {
    //   name: "Maxwell Street Market",
    //   image: "maxwell-street-market.jpg",
    //   alternatives: [],
    // },
    {
      name: "Promontory Point",
      image: "promontory-point.jpg",
      alternatives: [],
    },
    {
      name: "Calder's Flamingo",
      image: "calders-flamingo.jpg",
      alternatives: [],
    },
    {
      name: "The Green Mill",
      image: "the-green-mill.jpg",
      alternatives: [],
    },
    {
      name: "Divvy bikes",
      image: "divvy-bikes.jpg",
      alternatives: [],
    },
    {
      name: "Metra Electric line",
      image: "metra-electric-line.jpg",
      alternatives: [],
    },
    // {
    //   name: "Chicago Pedway",
    //   image: "chicago-pedway.jpg",
    //   alternatives: [],
    // },
    {
      name: "Garfield Park Conservatory",
      image: "garfield-park-conservatory.jpg",
      alternatives: [],
    },
    // {
    //   name: "The Robey rooftop",
    //   image: "the-robey-rooftop.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "The Violet Hour",
    //   image: "the-violet-hour.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "Andersonville Clark St.",
    //   image: "andersonville-clark-st.jpg",
    //   alternatives: [],
    // },
    // {
    //   name: "Chicago Pizza Museum (former)",
    //   image: "chicago-pizza-museum-former.jpg",
    //   alternatives: [],
    // },
    {
      name: "Shakespeare Theater Navy Pier",
      image: "shakespeare-theater-navy-pier.jpg",
      alternatives: [],
    },
    {
      name: "Willis Tower Skydeck",
      image: "willis-tower-skydeck.jpg",
      alternatives: [],
    },
  ],
};

const AppsCategory: CategoryMetadata = {
  name: "Apps",
  folder: "apps",
  examples: [
    {
      name: "Instagram",
      image: "instagram.png",
      alternatives: [],
    },
    {
      name: "Facebook",
      image: "facebook.png",
      alternatives: [],
    },
    {
      name: "YouTube",
      image: "youtube.png",
      alternatives: [],
    },
    {
      name: "TikTok",
      image: "tiktok.png",
      alternatives: [],
    },
    {
      name: "Snapchat",
      image: "snapchat.png",
      alternatives: [],
    },
    {
      name: "Twitter",
      image: "twitter.png",
      alternatives: [],
    },
    {
      name: "WhatsApp",
      image: "whatsapp.png",
      alternatives: [],
    },
    {
      name: "Netflix",
      image: "netflix.png",
      alternatives: [],
    },
    {
      name: "Spotify",
      image: "spotify.png",
      alternatives: [],
    },
    {
      name: "Amazon",
      image: "amazon.png",
      alternatives: [],
    },
    {
      name: "Gmail",
      image: "gmail.png",
      alternatives: [],
    },
    {
      name: "Google Maps",
      image: "google-maps.png",
      alternatives: [],
    },
    {
      name: "Uber",
      image: "uber.png",
      alternatives: [],
    },
    {
      name: "Venmo",
      image: "venmo.png",
      alternatives: [],
    },
    {
      name: "PayPal",
      image: "paypal.png",
      alternatives: [],
    },
    {
      name: "Zoom",
      image: "zoom.png",
      alternatives: [],
    },
    {
      name: "DoorDash",
      image: "doordash.png",
      alternatives: [],
    },
    {
      name: "Grubhub",
      image: "grubhub.png",
      alternatives: [],
    },
    {
      name: "Instacart",
      image: "instacart.png",
      alternatives: [],
    },
    {
      name: "Cash App",
      image: "cash-app.png",
      alternatives: [],
    },
    {
      name: "Reddit",
      image: "reddit.png",
      alternatives: [],
    },
    {
      name: "Pinterest",
      image: "pinterest.png",
      alternatives: [],
    },
    {
      name: "LinkedIn",
      image: "linkedin.png",
      alternatives: [],
    },
    {
      name: "Discord",
      image: "discord.png",
      alternatives: [],
    },
    {
      name: "Twitch",
      image: "twitch.png",
      alternatives: [],
    },
    {
      name: "Apple Maps",
      image: "apple-maps.png",
      alternatives: [],
    },
    {
      name: "Messenger",
      image: "messenger.png",
      alternatives: [],
    },
    {
      name: "Prime Video",
      image: "prime-video.jpg",
      alternatives: [],
    },
    {
      name: "Target",
      image: "target.png",
      alternatives: [],
    },
    {
      name: "Walmart",
      image: "walmart.png",
      alternatives: [],
    },
    {
      name: "ESPN",
      image: "espn.png",
      alternatives: [],
    },
    {
      name: "Disney",
      image: "disney.jpg",
      alternatives: [],
    },
    {
      name: "Kindle",
      image: "kindle.png",
      alternatives: [],
    },
    {
      name: "Shazam",
      image: "shazam.png",
      alternatives: [],
    },
    {
      name: "Roku",
      image: "roku.png",
      alternatives: [],
    },
    {
      name: "Slack",
      image: "slack.png",
      alternatives: [],
    },
    {
      name: "Microsoft Teams",
      image: "microsoft-teams.png",
      alternatives: [],
    },
    {
      name: "Robinhood",
      image: "robinhood.png",
      alternatives: [],
    },
    {
      name: "Fidelity",
      image: "fidelity.png",
      alternatives: [],
    },
    {
      name: "Southwest",
      image: "southwest.png",
      alternatives: [],
    },
    {
      name: "United Airlines",
      image: "united-airlines.png",
      alternatives: [],
    },
    {
      name: "Strava",
      image: "strava.png",
      alternatives: [],
    },
    {
      name: "Trello",
      image: "trello.png",
      alternatives: [],
    },
    {
      name: "Pandora",
      image: "pandora.png",
      alternatives: [],
    },
    {
      name: "Notion",
      image: "notion.png",
      alternatives: [],
    },
    {
      name: "Telegram",
      image: "telegram.png",
      alternatives: [],
    },
    {
      name: "Signal",
      image: "signal.png",
      alternatives: [],
    },
    {
      name: "WeChat",
      image: "wechat.png",
      alternatives: [],
    },
    {
      name: "Partiful",
      image: "partiful.png",
      alternatives: [],
    },
  ],
};

const BoardGamesCategory: CategoryMetadata = {
  name: "Board games",
  folder: "board-games",
  examples: [
    {
      name: "Monopoly",
      image: "monopoly.jpg",
      alternatives: [],
    },
    {
      name: "Scrabble",
      image: "scrabble.jpg",
      alternatives: [],
    },
    {
      name: "Chess",
      image: "chess.jpg",
      alternatives: [],
    },
    {
      name: "Clue",
      image: "clue.jpg",
      alternatives: [],
    },
    {
      name: "The Game of Life",
      image: "the-game-of-life.jpg",
      alternatives: [],
    },
    {
      name: "Battleship",
      image: "battleship.jpg",
      alternatives: [],
    },
    {
      name: "Connect Four",
      image: "connect-four.jpg",
      alternatives: [],
    },
    {
      name: "Operation",
      image: "operation.jpg",
      alternatives: [],
    },
    {
      name: "Sorry",
      image: "sorry.jpg",
      alternatives: [],
    },
    {
      name: "Risk",
      image: "risk.jpg",
      alternatives: [],
    },
    {
      name: "Trivial Pursuit",
      image: "trivial-pursuit.jpg",
      alternatives: [],
    },
    {
      name: "Pictionary",
      image: "pictionary.jpg",
      alternatives: [],
    },
    {
      name: "Taboo",
      image: "taboo.jpg",
      alternatives: [],
    },
    {
      name: "Scattergories",
      image: "scattergories.jpg",
      alternatives: [],
    },
    {
      name: "Twister",
      image: "twister.jpg",
      alternatives: [],
    },
    {
      name: "Yahtzee",
      image: "yahtzee.jpg",
      alternatives: [],
    },
    {
      name: "Candy Land",
      image: "candy-land.jpg",
      alternatives: [],
    },
    {
      name: "Chutes and Ladders",
      image: "chutes-and-ladders.jpg",
      alternatives: [],
    },
    {
      name: "Hungry Hungry Hippos",
      image: "hungry-hungry-hippos.jpg",
      alternatives: [],
    },
    {
      name: "Mouse Trap",
      image: "mouse-trap.jpg",
      alternatives: [],
    },
    {
      name: "Guess Who",
      image: "guess-who.jpg",
      alternatives: [],
    },
    {
      name: "Cards Against Humanity",
      image: "cards-against-humanity.jpg",
      alternatives: [],
    },
    {
      name: "Catan",
      image: "catan.jpg",
      alternatives: [],
    },
    {
      name: "Ticket to Ride",
      image: "ticket-to-ride.jpg",
      alternatives: [],
    },
    {
      name: "Pandemic",
      image: "pandemic.jpg",
      alternatives: [],
    },
    {
      name: "Apples to Apples",
      image: "apples-to-apples.jpg",
      alternatives: [],
    },
    {
      name: "Bananagrams",
      image: "bananagrams.jpg",
      alternatives: [],
    },
    {
      name: "Blokus",
      image: "blokus.jpg",
      alternatives: [],
    },
    {
      name: "Wingspan",
      image: "wingspan.jpg",
      alternatives: [],
    },
    {
      name: "Carcassonne",
      image: "carcassonne.jpg",
      alternatives: [],
    },
    {
      name: "Dominion",
      image: "dominion.jpg",
      alternatives: [],
    },
    {
      name: "Secret Hitler",
      image: "secret-hitler.jpg",
      alternatives: [],
    },
    {
      name: "Stratego",
      image: "stratego.jpg",
      alternatives: [],
    },
    {
      name: "Othello",
      image: "othello.jpg",
      alternatives: [],
    },
    {
      name: "Backgammon",
      image: "backgammon.jpg",
      alternatives: [],
    },
    {
      name: "Trouble",
      image: "trouble.jpg",
      alternatives: [],
    },
    {
      name: "Fluxx",
      image: "fluxx.jpg",
      alternatives: [],
    },
    {
      name: "Forbidden Island",
      image: "forbidden-island.jpg",
      alternatives: [],
    },
    {
      name: "7 Wonders",
      image: "7-wonders.jpg",
      alternatives: [],
    },
    {
      name: "Azul",
      image: "azul.jpg",
      alternatives: [],
    },
    {
      name: "Five Tribes",
      image: "five-tribes.jpg",
      alternatives: [],
    },
    {
      name: "Villainous",
      image: "villainous.jpg",
      alternatives: [],
    },
    {
      name: "Wavelength",
      image: "wavelength.jpg",
      alternatives: [],
    },
    {
      name: "Hues and Clues",
      image: "hues-and-clues.jpg",
      alternatives: [],
    },
    {
      name: "Labyrinth",
      image: "labyrinth.jpg",
      alternatives: [],
    },
    {
      name: "Aggravation",
      image: "aggravation.jpg",
      alternatives: [],
    },
    {
      name: "Gloomhaven",
      image: "gloomhaven.jpg",
      alternatives: [],
    },
    {
      name: "Spirit Island",
      image: "spirit-island.jpg",
      alternatives: [],
    },
    {
      name: "Shadows Over Camelot",
      image: "shadows-over-camelot.jpg",
      alternatives: [],
    },
    {
      name: "Decrypto",
      image: "decrypto.jpg",
      alternatives: [],
    },
    {
      name: "Arkham Horror",
      image: "arkham-horror.jpg",
      alternatives: [],
    },
  ],
};

const StatesCategory: CategoryMetadata = {
  name: "States",
  folder: "states",
  examples: [
    { name: "California", image: "california.jpg", alternatives: [] },
    { name: "Texas", image: "texas.jpg", alternatives: [] },
    { name: "New York", image: "new-york.jpg", alternatives: [] },
    { name: "Florida", image: "florida.jpg", alternatives: [] },
    { name: "Illinois", image: "illinois.jpg", alternatives: [] },
    { name: "Pennsylvania", image: "pennsylvania.jpg", alternatives: [] },
    { name: "Ohio", image: "ohio.png", alternatives: [] },
    { name: "Michigan", image: "michigan.jpg", alternatives: [] },
    { name: "Georgia", image: "georgia.jpg", alternatives: [] },
    { name: "North Carolina", image: "north-carolina.jpg", alternatives: [] },
    { name: "New Jersey", image: "new-jersey.jpg", alternatives: [] },
    { name: "Virginia", image: "virginia.jpg", alternatives: [] },
    { name: "Washington", image: "washington.jpg", alternatives: [] },
    { name: "Massachusetts", image: "massachusetts.png", alternatives: [] },
    { name: "Tennessee", image: "tennessee.png", alternatives: [] },
    { name: "Arizona", image: "arizona.jpg", alternatives: [] },
    { name: "Indiana", image: "indiana.jpg", alternatives: [] },
    { name: "Missouri", image: "missouri.jpg", alternatives: [] },
    { name: "Maryland", image: "maryland.jpg", alternatives: [] },
    { name: "Wisconsin", image: "wisconsin.jpg", alternatives: [] },
    { name: "Colorado", image: "colorado.jpg", alternatives: [] },
    { name: "Minnesota", image: "minnesota.jpg", alternatives: [] },
    { name: "Louisiana", image: "louisiana.jpg", alternatives: [] },
    { name: "Alabama", image: "alabama.jpg", alternatives: [] },
    { name: "Kentucky", image: "kentucky.png", alternatives: [] },
    { name: "Oregon", image: "oregon.jpg", alternatives: [] },
    { name: "Oklahoma", image: "oklahoma.jpg", alternatives: [] },
    { name: "Connecticut", image: "connecticut.jpg", alternatives: [] },
    { name: "Iowa", image: "iowa.jpg", alternatives: [] },
    { name: "Arkansas", image: "arkansas.jpg", alternatives: [] },
    { name: "Mississippi", image: "mississippi.jpg", alternatives: [] },
    { name: "Kansas", image: "kansas.jpg", alternatives: [] },
    { name: "Utah", image: "utah.jpg", alternatives: [] },
    { name: "Nevada", image: "nevada.png", alternatives: [] },
    { name: "New Mexico", image: "new-mexico.jpg", alternatives: [] },
    { name: "West Virginia", image: "west-virginia.jpg", alternatives: [] },
    { name: "Nebraska", image: "nebraska.jpg", alternatives: [] },
    { name: "Idaho", image: "idaho.jpg", alternatives: [] },
    { name: "Maine", image: "maine.jpg", alternatives: [] },
    { name: "Montana", image: "montana.jpg", alternatives: [] },
    { name: "Alaska", image: "alaska.jpg", alternatives: [] },
    { name: "South Dakota", image: "south-dakota.jpg", alternatives: [] },
    { name: "North Dakota", image: "north-dakota.jpg", alternatives: [] },
    { name: "Vermont", image: "vermont.jpg", alternatives: [] },
    { name: "Rhode Island", image: "rhode-island.jpg", alternatives: [] },
    { name: "Delaware", image: "delaware.jpg", alternatives: [] },
    { name: "Hawaii", image: "hawaii.jpg", alternatives: [] },
    { name: "New Hampshire", image: "new-hampshire.jpg", alternatives: [] },
    { name: "South Carolina", image: "south-carolina.jpg", alternatives: [] },
    { name: "Wyoming", image: "wyoming.jpg", alternatives: [] },
  ],
};

const HarryPotterCharactersCategory: CategoryMetadata = {
  name: "Harry Potter characters",
  folder: "harry-potter-characters",
  examples: [
    { name: "Harry Potter", image: "harry-potter.jpg", alternatives: [] },
    {
      name: "Hermione Granger",
      image: "hermione-granger.jpg",
      alternatives: [],
    },
    { name: "Ron Weasley", image: "ron-weasley.jpg", alternatives: [] },
    {
      name: "Albus Dumbledore",
      image: "albus-dumbledore.jpg",
      alternatives: [],
    },
    { name: "Lord Voldemort", image: "lord-voldemort.jpg", alternatives: [] },
    { name: "Severus Snape", image: "severus-snape.jpg", alternatives: [] },
    { name: "Rubeus Hagrid", image: "rubeus-hagrid.jpg", alternatives: [] },
    { name: "Draco Malfoy", image: "draco-malfoy.jpg", alternatives: [] },
    {
      name: "Minerva McGonagall",
      image: "minerva-mcgonagall.jpg",
      alternatives: [],
    },
    { name: "Sirius Black", image: "sirius-black.jpg", alternatives: [] },
    { name: "Remus Lupin", image: "remus-lupin.jpg", alternatives: [] },
    {
      name: "Bellatrix Lestrange",
      image: "bellatrix-lestrange.jpg",
      alternatives: [],
    },
    {
      name: "Dolores Umbridge",
      image: "dolores-umbridge.jpg",
      alternatives: [],
    },
    { name: "Luna Lovegood", image: "luna-lovegood.jpg", alternatives: [] },
    {
      name: "Neville Longbottom",
      image: "neville-longbottom.jpg",
      alternatives: [],
    },
    { name: "Ginny Weasley", image: "ginny-weasley.jpg", alternatives: [] },
    { name: "Dobby", image: "dobby.jpg", alternatives: [] },
    { name: "Lucius Malfoy", image: "lucius-malfoy.jpg", alternatives: [] },
    { name: "Molly Weasley", image: "molly-weasley.jpg", alternatives: [] },
    { name: "Arthur Weasley", image: "arthur-weasley.jpg", alternatives: [] },
    { name: "Fred Weasley", image: "fred-weasley.jpg", alternatives: [] },
    { name: "George Weasley", image: "george-weasley.jpg", alternatives: [] },
    { name: "Cedric Diggory", image: "cedric-diggory.jpg", alternatives: [] },
    { name: "Cho Chang", image: "cho-chang.jpg", alternatives: [] },
    {
      name: "Gilderoy Lockhart",
      image: "gilderoy-lockhart.jpg",
      alternatives: [],
    },
    {
      name: "Peter Pettigrew",
      image: "peter-pettigrew.jpg",
      alternatives: [],
    },
    { name: "Rita Skeeter", image: "rita-skeeter.jpg", alternatives: [] },
    {
      name: "Sybil Trelawney",
      image: "sybil-trelawney.jpg",
      alternatives: [],
    },
    { name: "Viktor Krum", image: "viktor-krum.jpg", alternatives: [] },
    {
      name: "Nymphadora Tonks",
      image: "nymphadora-tonks.jpg",
      alternatives: [],
    },
    {
      name: "Kingsley Shacklebolt",
      image: "kingsley-shacklebolt.jpg",
      alternatives: [],
    },
    { name: "Alastor Moody", image: "alastor-moody.jpg", alternatives: [] },
    { name: "Percy Weasley", image: "percy-weasley.jpg", alternatives: [] },
    { name: "Bill Weasley", image: "bill-weasley.jpg", alternatives: [] },
    // {
    //   name: "Charlie Weasley",
    //   image: "charlie-weasley.jpg",
    //   alternatives: [],
    // },
    { name: "Lavender Brown", image: "lavender-brown.jpg", alternatives: [] },
    {
      name: "Seamus Finnigan",
      image: "seamus-finnigan.jpg",
      alternatives: [],
    },
    { name: "Dean Thomas", image: "dean-thomas.jpg", alternatives: [] },
    {
      name: "Narcissa Malfoy",
      image: "narcissa-malfoy.jpg",
      alternatives: [],
    },
    // {
    //   name: "Barty Crouch Jr.",
    //   image: "barty-crouch-jr.png",
    //   alternatives: [],
    // },
    {
      name: "Cornelius Fudge",
      image: "cornelius-fudge.jpg",
      alternatives: [],
    },
    {
      name: "Horace Slughorn",
      image: "horace-slughorn.jpg",
      alternatives: [],
    },
    { name: "Argus Filch", image: "argus-filch.jpg", alternatives: [] },
    { name: "Kreacher", image: "kreacher.jpg", alternatives: [] },
    { name: "Padma Patil", image: "padma-patil.jpg", alternatives: [] },
    { name: "Parvati Patil", image: "parvati-patil.jpg", alternatives: [] },
    { name: "Igor Karkaroff", image: "igor-karkaroff.jpg", alternatives: [] },
    {
      name: "Fenrir Greyback",
      image: "fenrir-greyback.jpg",
      alternatives: [],
    },
    { name: "Pomona Sprout", image: "pomona-sprout.jpg", alternatives: [] },
  ],
};

const FruitsCategory: CategoryMetadata = {
  name: "Fruits",
  folder: "fruits",
  examples: [
    { name: "Apple", image: "apple.png", alternatives: ["Apples"] },
    { name: "Banana", image: "banana.png", alternatives: ["Bananas"] },
    { name: "Blackberry", image: "blackberry.png", alternatives: ["Blackberries"] },
    { name: "Blueberry", image: "blueberry.png", alternatives: ["Blueberries"] },
    { name: "Coconut", image: "coconut.png", alternatives: ["Coconuts"] },
    { name: "Cherry", image: "cherry.png", alternatives: ["Cherries"] },
    { name: "Dates", image: "dates.png", alternatives: ["Date"] },
    { name: "Dragon Fruit", image: "dragon-fruit.png", alternatives: ["Pitaya"] },
    { name: "Durian", image: "durian.png", alternatives: [] },
    { name: "Grapes", image: "grapes.png", alternatives: ["Grape"] },
    { name: "Kiwi", image: "kiwi.png", alternatives: ["Kiwifruit"] },
    { name: "Jackfruit", image: "jackfruit.png", alternatives: ["Jack Fruit"] },
    { name: "Lemon", image: "lemon.png", alternatives: ["Lemons"] },
    { name: "Lime", image: "lime.png", alternatives: ["Limes"] },
    { name: "Lychee", image: "lychee.png", alternatives: ["Litchi"] },
    { name: "Mango", image: "mango.png", alternatives: ["Mangoes"] },
    { name: "Mangosteen", image: "mangosteen.png", alternatives: [] },
    { name: "Melon", image: "melon.png", alternatives: ["Melons"] },
    { name: "Orange", image: "orange.png", alternatives: ["Oranges"] },
    { name: "Papaya", image: "papaya.png", alternatives: ["Papayas"] },
    { name: "Passion Fruit", image: "passion-fruit.png", alternatives: [] },
    { name: "Peach", image: "peach.png", alternatives: ["Peaches"] },
    { name: "Pear", image: "pear.png", alternatives: ["Pears"] },
    { name: "Pineapple", image: "pineapple.png", alternatives: ["Pineapples"] },
    { name: "Pomegranate", image: "pomegranate.png", alternatives: [] },
    { name: "Rambutan", image: "rambutan.png", alternatives: [] },
    { name: "Raspberries", image: "raspberries.png", alternatives: ["Raspberry"] },
    { name: "Strawberry", image: "strawberry.png", alternatives: ["Strawberries"] },
    { name: "Tangerine", image: "tangerine.png", alternatives: ["Tangerines"] },
    { name: "Watermelon", image: "watermelon.png", alternatives: ["Watermelons"] },
    { name: "Guava", image: "guava.png", alternatives: [] },
    { name: "Plum", image: "plum.png", alternatives: ["Plums"] },
    { name: "Persimmon", image: "persimmon.png", alternatives: [] },
    { name: "Pomelo", image: "pomelo.png", alternatives: ["Pommelo"] },
    { name: "Star Fruit", image: "star-fruit.png", alternatives: ["Carambola"] },
    { name: "Longan", image: "longan.png", alternatives: [] },
    { name: "Loquat", image: "loquat.png", alternatives: [] },
    { name: "Cranberry", image: "cranberry.png", alternatives: ["Cranberries"] },
    { name: "Apricot", image: "apricot.png", alternatives: ["Apricots"] },
    { name: "Honeydew", image: "honeydew.png", alternatives: ["Honeydew Melon"] },
    { name: "Avocado", image: "avocado.png", alternatives: ["Avocados"] },
    { name: "Cacao", image: "cacao.png", alternatives: ["Cocoa"] },
    { name: "Calamansi", image: "calamansi.png", alternatives: ["Calamondin"] },
    { name: "Cucumber", image: "cucumber.png", alternatives: ["Cucumbers"] },
    { name: "Eggplant", image: "eggplant.png", alternatives: ["Aubergine"] },
    { name: "Okra", image: "okra.png", alternatives: ["Lady Finger", "Lady's Finger"] },
    { name: "Raisin", image: "raisin.png", alternatives: ["Raisins"] },
    { name: "Star Apple", image: "star-apple.png", alternatives: [] },
    { name: "Tamarind", image: "tamarind.png", alternatives: ["Tamarine"] },
    { name: "Tomato", image: "tomato.png", alternatives: ["Tomatoes"] },
    { name: "Ube", image: "ube.png", alternatives: ["Purple Yam"] },
  ],
};

const SpiritHalloweenCatalogueCategory: CategoryMetadata = {
  name: "Spirit Halloween Catalogue",
  folder: "spirit-halloween-catalogue",
  examples: [
    { name: "Batman", image: "batman.jpg", alternatives: [] },
    { name: "Cat costume", image: "cat-costume.jpg", alternatives: [] },
    { name: "Cheerleader", image: "cheerleader.jpg", alternatives: [] },
    { name: "Chucky", image: "chucky.jpg", alternatives: [] },
    { name: "Beetlejuice", image: "beetlejuice.jpg", alternatives: [] },
    { name: "Angel", image: "angel.jpg", alternatives: [] },
    { name: "Astronaut", image: "astronaut.jpg", alternatives: [] },
    { name: "Banana suit", image: "banana-suit.jpg", alternatives: [] },
    { name: "Barbie", image: "barbie.jpg", alternatives: [] },
    { name: "Clown", image: "clown.jpg", alternatives: [] },
    { name: "Cowboy", image: "cowboy.jpg", alternatives: [] },
    { name: "Darth Vader", image: "darth-vader.jpg", alternatives: [] },
    { name: "Devil", image: "devil.jpg", alternatives: [] },
    { name: "Doctor", image: "doctor.jpg", alternatives: [] },
    { name: "Dog costume", image: "dog-costume.jpg", alternatives: [] },
    { name: "Fairy", image: "fairy.jpg", alternatives: [] },
    { name: "Firefighter", image: "firefighter.jpg", alternatives: [] },
    { name: "Football player", image: "football-player.jpg", alternatives: [] },
    { name: "Freddy Krueger", image: "freddy-krueger.jpg", alternatives: [] },
    { name: "Ghost", image: "ghost.jpg", alternatives: [] },
    { name: "Ghostface", image: "ghostface.jpg", alternatives: [] },
    { name: "Grim Reaper", image: "grim-reaper.jpg", alternatives: [] },
    { name: "Harley Quinn", image: "harley-quinn.jpg", alternatives: [] },
    { name: "Hot dog suit", image: "hot-dog-suit.jpg", alternatives: [] },
    {
      name: "Inflatable dinosaur",
      image: "inflatable-dinosaur.jpg",
      alternatives: [],
    },
    { name: "Jason Voorhees", image: "jason-voorhees.jpg", alternatives: [] },
    { name: "Joker", image: "joker.jpg", alternatives: [] },
    { name: "Ken", image: "ken.jpg", alternatives: [] },
    { name: "Mad scientist", image: "mad-scientist.jpg", alternatives: [] },
    { name: "Mario", image: "mario.jpg", alternatives: [] },
    { name: "Mermaid", image: "mermaid.jpg", alternatives: [] },
    { name: "Michael Myers", image: "michael-myers.jpg", alternatives: [] },
    { name: "Minion", image: "minion.jpg", alternatives: [] },
    { name: "Mummy", image: "mummy.jpg", alternatives: [] },
    { name: "Nurse", image: "nurse.jpg", alternatives: [] },
    { name: "Pennywise", image: "pennywise.jpg", alternatives: [] },
    { name: "Pirate", image: "pirate.jpg", alternatives: [] },
    { name: "Police officer", image: "police-officer.jpg", alternatives: [] },
    { name: "Pumpkin costume", image: "pumpkin-costume.jpg", alternatives: [] },
    { name: "Skeleton", image: "skeleton.jpg", alternatives: [] },
    { name: "Spider-Man", image: "spider-man.jpg", alternatives: [] },
    { name: "Stormtrooper", image: "stormtrooper.jpg", alternatives: [] },
    { name: "Supergirl", image: "supergirl.jpg", alternatives: [] },
    { name: "Vampire", image: "vampire.jpg", alternatives: [] },
    {
      name: "Wednesday Addams",
      image: "wednesday-addams.jpg",
      alternatives: [],
    },
    { name: "Werewolf", image: "werewolf.jpg", alternatives: [] },
    { name: "Witch", image: "witch.jpg", alternatives: [] },
    { name: "Wonder Woman", image: "wonder-woman.jpg", alternatives: [] },
    { name: "Zombie", image: "zombie.jpg", alternatives: [] },
  ],
};

const SuperherosCategory: CategoryMetadata = {
  name: "Superheros",
  folder: "superheros",
  examples: [
    {
      name: "Superman",
      image: "superman.jpg",
      alternatives: [],
    },
    {
      name: "Batman",
      image: "batman.jpg",
      alternatives: [],
    },
    {
      name: "Spider-Man",
      image: "spider-man.jpg",
      alternatives: [],
    },
    {
      name: "Iron Man",
      image: "iron-man.jpg",
      alternatives: [],
    },
    {
      name: "Captain America",
      image: "captain-america.jpg",
      alternatives: [],
    },
    {
      name: "Wonder Woman",
      image: "wonder-woman.jpg",
      alternatives: [],
    },
    {
      name: "Hulk",
      image: "hulk.jpg",
      alternatives: [],
    },
    {
      name: "Thor",
      image: "thor.jpg",
      alternatives: [],
    },
    {
      name: "Black Widow",
      image: "black-widow.jpg",
      alternatives: [],
    },
    {
      name: "Wolverine",
      image: "wolverine.jpg",
      alternatives: [],
    },
    {
      name: "The Flash",
      image: "the-flash.jpg",
      alternatives: [],
    },
    {
      name: "Deadpool",
      image: "deadpool.jpg",
      alternatives: [],
    },
    {
      name: "Black Panther",
      image: "black-panther.jpg",
      alternatives: [],
    },
    {
      name: "Doctor Strange",
      image: "doctor-strange.jpg",
      alternatives: [],
    },
    {
      name: "Aquaman",
      image: "aquaman.jpg",
      alternatives: [],
    },
    {
      name: "Green Lantern",
      image: "green-lantern.jpg",
      alternatives: [],
    },
    {
      name: "Captain Marvel",
      image: "captain-marvel.jpg",
      alternatives: [],
    },
    {
      name: "Ant-Man",
      image: "ant-man.jpg",
      alternatives: [],
    },
    {
      name: "Hawkeye",
      image: "hawkeye.jpg",
      alternatives: [],
    },
    {
      name: "Scarlet Witch",
      image: "scarlet-witch.jpg",
      alternatives: [],
    },
    {
      name: "Vision",
      image: "vision.jpg",
      alternatives: [],
    },
    {
      name: "Star-Lord",
      image: "star-lord.jpg",
      alternatives: [],
    },
    {
      name: "Gamora",
      image: "gamora.jpg",
      alternatives: [],
    },
    {
      name: "Groot",
      image: "groot.jpg",
      alternatives: [],
    },
    {
      name: "Rocket Raccoon",
      image: "rocket-raccoon.jpg",
      alternatives: [],
    },
    {
      name: "Drax",
      image: "drax.jpg",
      alternatives: [],
    },
    {
      name: "The Wasp",
      image: "the-wasp.jpg",
      alternatives: [],
    },
    {
      name: "Shazam",
      image: "shazam.jpg",
      alternatives: [],
    },
    {
      name: "Green Arrow",
      image: "green-arrow.jpg",
      alternatives: [],
    },
    {
      name: "Supergirl",
      image: "supergirl.jpg",
      alternatives: [],
    },
    {
      name: "Batgirl",
      image: "batgirl.jpg",
      alternatives: [],
    },
    {
      name: "Robin",
      image: "robin.jpg",
      alternatives: [],
    },
    {
      name: "Cyclops",
      image: "cyclops.jpg",
      alternatives: [],
    },
    {
      name: "Jean Grey",
      image: "jean-grey.jpg",
      alternatives: [],
    },
    {
      name: "Storm",
      image: "storm.jpg",
      alternatives: [],
    },
    {
      name: "Professor X",
      image: "professor-x.jpg",
      alternatives: [],
    },
    {
      name: "Rogue",
      image: "rogue.jpg",
      alternatives: [],
    },
    {
      name: "Gambit",
      image: "gambit.jpg",
      alternatives: [],
    },
    {
      name: "Beast Boy",
      image: "beast-boy.jpg",
      alternatives: [],
    },
    {
      name: "Raven",
      image: "raven.jpg",
      alternatives: [],
    },
    {
      name: "Starfire",
      image: "starfire.jpg",
      alternatives: [],
    },
    {
      name: "Daredevil",
      image: "daredevil.jpg",
      alternatives: [],
    },
    {
      name: "Cyborg",
      image: "cyborg.jpg",
      alternatives: [],
    },
    {
      name: "Nightwing",
      image: "nightwing.jpg",
      alternatives: [],
    },
    {
      name: "The Thing",
      image: "the-thing.jpg",
      alternatives: [],
    },
    {
      name: "Mr. Fantastic",
      image: "mr-fantastic.jpg",
      alternatives: [],
    },
    {
      name: "Invisible Woman",
      image: "invisible-woman.jpg",
      alternatives: [],
    },
    {
      name: "Human Torch",
      image: "human-torch.jpg",
      alternatives: [],
    },
    {
      name: "Silver Surfer",
      image: "silver-surfer.jpg",
      alternatives: [],
    },
    {
      name: "Martian Manhunter",
      image: "martian-manhunter.jpg",
      alternatives: [],
    },
  ],
};

const VideoGameCharactersCategory: CategoryMetadata = {
  name: "Video Game Characters",
  folder: "video-game-characters",
  examples: [
    {
      name: "Mario",
      image: "mario.jpg",
      alternatives: [],
    },
    {
      name: "Pikachu",
      image: "pikachu.jpg",
      alternatives: [],
    },
    {
      name: "Link",
      image: "link.png",
      alternatives: [],
    },
    {
      name: "Sonic the Hedgehog",
      image: "sonic-the-hedgehog.jpg",
      alternatives: [],
    },
    {
      name: "Pac-Man",
      image: "pac-man.jpg",
      alternatives: [],
    },
    {
      name: "Donkey Kong",
      image: "donkey-kong.jpg",
      alternatives: [],
    },
    {
      name: "Luigi",
      image: "luigi.png",
      alternatives: [],
    },
    {
      name: "Princess Peach",
      image: "princess-peach.jpg",
      alternatives: [],
    },
    {
      name: "Bowser",
      image: "bowser.jpg",
      alternatives: [],
    },
    {
      name: "Yoshi",
      image: "yoshi.jpg",
      alternatives: [],
    },
    // {
    //   name: "Princess Zelda",
    //   image: "princess-zelda.jpg",
    //   alternatives: [],
    // },
    {
      name: "Zelda",
      image: "zelda.jpg",
      alternatives: [],
    },
    {
      name: "Ganondorf",
      image: "ganondorf.jpg",
      alternatives: [],
    },
    {
      name: "Cloud Strife",
      image: "cloud-strife.jpg",
      alternatives: [],
    },
    {
      name: "Master Chief",
      image: "master-chief.jpg",
      alternatives: [],
    },
    {
      name: "Lara Croft",
      image: "lara-croft.png",
      alternatives: [],
    },
    {
      name: "Solid Snake",
      image: "solid-snake.png",
      alternatives: [],
    },
    {
      name: "Kratos",
      image: "kratos.jpg",
      alternatives: [],
    },
    {
      name: "Nathan Drake",
      image: "nathan-drake.jpg",
      alternatives: [],
    },
    {
      name: "Charizard",
      image: "charizard.jpg",
      alternatives: [],
    },
    {
      name: "Steve",
      image: "steve.jpg",
      alternatives: [],
    },
    {
      name: "Crash Bandicoot",
      image: "crash-bandicoot.jpg",
      alternatives: [],
    },
    {
      name: "Spyro the Dragon",
      image: "spyro-the-dragon.jpg",
      alternatives: [],
    },
    {
      name: "Tails",
      image: "tails.png",
      alternatives: [],
    },
    {
      name: "Knuckles",
      image: "knuckles.jpg",
      alternatives: [],
    },
    {
      name: "Samus Aran",
      image: "samus-aran.jpg",
      alternatives: [],
    },
    {
      name: "Kirby",
      image: "kirby.png",
      alternatives: [],
    },
    {
      name: "Mega Man",
      image: "mega-man.jpg",
      alternatives: [],
    },
    {
      name: "Ryu",
      image: "ryu.jpg",
      alternatives: [],
    },
    {
      name: "Ken Masters",
      image: "ken-masters.png",
      alternatives: [],
    },
    {
      name: "Chun-Li",
      image: "chun-li.jpg",
      alternatives: [],
    },
    {
      name: "Sephiroth",
      image: "sephiroth.jpg",
      alternatives: [],
    },
    {
      name: "Scorpion",
      image: "scorpion.jpg",
      alternatives: [],
    },
    {
      name: "Sub-Zero",
      image: "sub-zero.jpg",
      alternatives: [],
    },
    {
      name: "Ellie",
      image: "ellie.jpg",
      alternatives: [],
    },
    {
      name: "Joel Miller",
      image: "joel-miller.jpg",
      alternatives: [],
    },
    {
      name: "Geralt of Rivia",
      image: "geralt-of-rivia.jpg",
      alternatives: [],
    },
    {
      name: "Arthur Morgan",
      image: "arthur-morgan.jpg",
      alternatives: [],
    },
    {
      name: "Joker",
      image: "joker.jpg",
      alternatives: [],
    },
    {
      name: "Tracer",
      image: "tracer.jpg",
      alternatives: [],
    },
    {
      name: "Doom Slayer",
      image: "doom-slayer.jpg",
      alternatives: [],
    },
    {
      name: "Gordon Freeman",
      image: "gordon-freeman.jpg",
      alternatives: [],
    },
    {
      name: "Sora",
      image: "sora.jpg",
      alternatives: [],
    },
    {
      name: "Rayman",
      image: "rayman.jpg",
      alternatives: [],
    },
    {
      name: "Dr. Eggman",
      image: "dr-eggman.jpg",
      alternatives: [],
    },
    {
      name: "Jill Valentine",
      image: "jill-valentine.jpg",
      alternatives: [],
    },
    {
      name: "Leon S. Kennedy",
      image: "leon-s-kennedy.jpg",
      alternatives: [],
    },
    {
      name: "Ezio Auditore",
      image: "ezio-auditore.jpg",
      alternatives: [],
    },
    {
      name: "Altaïr Ibn-La'Ahad",
      image: "altaïr-ibn-laahad.jpg",
      alternatives: [],
    },
    {
      name: "Agent 47",
      image: "agent-47.jpg",
      alternatives: [],
    },
  ],
};

const CitySkylinesCategory: CategoryMetadata = {
  name: "City Skylines",
  folder: "city-skylines",
  examples: [
    {
      name: "New York City",
      image: "new-york-city.jpg",
      alternatives: [],
    },
    {
      name: "London",
      image: "london.jpg",
      alternatives: [],
    },
    {
      name: "Paris",
      image: "paris.jpg",
      alternatives: [],
    },
    {
      name: "Tokyo",
      image: "tokyo.jpg",
      alternatives: [],
    },
    {
      name: "Los Angeles",
      image: "los-angeles.jpg",
      alternatives: [],
    },
    {
      name: "Chicago",
      image: "chicago.jpg",
      alternatives: [],
    },
    {
      name: "San Francisco",
      image: "san-francisco.jpg",
      alternatives: [],
    },
    {
      name: "Las Vegas",
      image: "las-vegas.jpg",
      alternatives: [],
    },
    {
      name: "Miami",
      image: "miami.jpg",
      alternatives: [],
    },
    {
      name: "Dubai",
      image: "dubai.jpg",
      alternatives: [],
    },
    {
      name: "Hong Kong",
      image: "hong-kong.jpg",
      alternatives: [],
    },
    {
      name: "Shanghai",
      image: "shanghai.jpg",
      alternatives: [],
    },
    {
      name: "Singapore",
      image: "singapore.jpg",
      alternatives: [],
    },
    {
      name: "Sydney",
      image: "sydney.jpg",
      alternatives: [],
    },
    {
      name: "Toronto",
      image: "toronto.jpg",
      alternatives: [],
    },
    {
      name: "Seoul",
      image: "seoul.jpg",
      alternatives: [],
    },
    {
      name: "Moscow",
      image: "moscow.jpg",
      alternatives: [],
    },
    {
      name: "Istanbul",
      image: "istanbul.jpg",
      alternatives: [],
    },
    {
      name: "Rio de Janeiro",
      image: "rio-de-janeiro.jpg",
      alternatives: [],
    },
    {
      name: "Bangkok",
      image: "bangkok.jpg",
      alternatives: [],
    },
    {
      name: "Beijing",
      image: "beijing.jpg",
      alternatives: [],
    },
    {
      name: "Mumbai",
      image: "mumbai.jpg",
      alternatives: [],
    },
    {
      name: "Berlin",
      image: "berlin.jpg",
      alternatives: [],
    },
    {
      name: "Rome",
      image: "rome.jpg",
      alternatives: [],
    },
    {
      name: "Barcelona",
      image: "barcelona.jpg",
      alternatives: [],
    },
    {
      name: "Madrid",
      image: "madrid.jpg",
      alternatives: [],
    },
    {
      name: "Boston",
      image: "boston.jpg",
      alternatives: [],
    },
    {
      name: "Philadelphia",
      image: "philadelphia.jpg",
      alternatives: [],
    },
    {
      name: "Dallas",
      image: "dallas.jpg",
      alternatives: [],
    },
    {
      name: "Houston",
      image: "houston.jpg",
      alternatives: [],
    },
    {
      name: "Atlanta",
      image: "atlanta.jpg",
      alternatives: [],
    },
    {
      name: "Seattle",
      image: "seattle.jpg",
      alternatives: [],
    },
    {
      name: "Vancouver",
      image: "vancouver.jpg",
      alternatives: [],
    },
    {
      name: "Melbourne",
      image: "melbourne.jpg",
      alternatives: [],
    },
    {
      name: "Taipei",
      image: "taipei.jpg",
      alternatives: [],
    },
    {
      name: "Athens",
      image: "athens.jpg",
      alternatives: [],
    },
    {
      name: "Cairo",
      image: "cairo.jpg",
      alternatives: [],
    },
    {
      name: "Mexico City",
      image: "mexico-city.jpg",
      alternatives: [],
    },
    {
      name: "Sao Paulo",
      image: "sao-paulo.jpg",
      alternatives: [],
    },
    {
      name: "Kuala Lumpur",
      image: "kuala-lumpur.jpg",
      alternatives: [],
    },
    {
      name: "Frankfurt",
      image: "frankfurt.jpg",
      alternatives: [],
    },
    {
      name: "Osaka",
      image: "osaka.jpg",
      alternatives: [],
    },
    {
      name: "Jakarta",
      image: "jakarta.jpg",
      alternatives: [],
    },
    {
      name: "Manila",
      image: "manila.jpg",
      alternatives: [],
    },
    {
      name: "Buenos Aires",
      image: "buenos-aires.jpg",
      alternatives: [],
    },
    {
      name: "Santiago",
      image: "santiago.jpg",
      alternatives: [],
    },
    {
      name: "Bogota",
      image: "bogota.jpg",
      alternatives: [],
    },
    {
      name: "Delhi",
      image: "delhi.jpg",
      alternatives: [],
    },
    {
      name: "Johannesburg",
      image: "johannesburg.jpg",
      alternatives: [],
    },
    {
      name: "Panama City",
      image: "panama-city.jpg",
      alternatives: [],
    },
  ],
};

const MoviesCategory: CategoryMetadata = {
  name: "Movies",
  folder: "movies",
  examples: [
    {
      name: "Star Wars: A New Hope",
      image: "star-wars-a-new-hope.jpg",
      alternatives: [],
    },

    {
      name: "Titanic",
      image: "titanic.jpg",
      alternatives: [],
    },
    {
      name: "The Dark Knight",
      image: "the-dark-knight.jpg",
      alternatives: [],
    },
    {
      name: "The Lord of the Rings: The Fellowship of the Ring",
      image: "the-lord-of-the-rings-the-fellowship-of-the-ring.jpg",
      alternatives: [],
    },

    {
      name: "Avengers: Endgame",
      image: "avengers-endgame.jpg",
      alternatives: [],
    },
    {
      name: "The Avengers (2012)",
      image: "the-avengers-2012.jpg",
      alternatives: [],
    },
    {
      name: "Iron Man",
      image: "iron-man.jpg",
      alternatives: [],
    },
    {
      name: "Black Panther",
      image: "black-panther.jpg",
      alternatives: [],
    },
    {
      name: "Spider-Man (2002)",
      image: "spider-man-2002.jpg",
      alternatives: [],
    },
    {
      name: "Harry Potter and the Sorcerer's Stone",
      image: "harry-potter-and-the-sorcerers-stone.jpg",
      alternatives: [],
    },
    {
      name: "The Lion King (1994)",
      image: "the-lion-king-1994.jpg",
      alternatives: [],
    },
    {
      name: "Toy Story",
      image: "toy-story.jpg",
      alternatives: [],
    },
    {
      name: "Finding Nemo",
      image: "finding-nemo.jpg",
      alternatives: [],
    },
    {
      name: "Frozen",
      image: "frozen.jpg",
      alternatives: [],
    },
    {
      name: "Shrek",
      image: "shrek.jpg",
      alternatives: [],
    },
    {
      name: "Jurassic Park",
      image: "jurassic-park.jpg",
      alternatives: [],
    },
    {
      name: "The Matrix",
      image: "the-matrix.jpg",
      alternatives: [],
    },
    {
      name: "Forrest Gump",
      image: "forrest-gump.jpg",
      alternatives: [],
    },
    {
      name: "Pirates of the Caribbean: The Curse of the Black Pearl",
      image: "pirates-of-the-caribbean-the-curse-of-the-black-pearl.jpg",
      alternatives: [],
    },
    {
      name: "The Godfather",
      image: "the-godfather.jpg",
      alternatives: [],
    },
    {
      name: "The Shawshank Redemption",
      image: "the-shawshank-redemption.jpg",
      alternatives: [],
    },
    {
      name: "The Shining",
      image: "the-shining.jpg",
      alternatives: [],
    },
    {
      name: "The Exorcist",
      image: "the-exorcist.jpg",
      alternatives: [],
    },
    {
      name: "Psycho",
      image: "psycho.jpg",
      alternatives: [],
    },
    {
      name: "Jaws",
      image: "jaws.jpg",
      alternatives: [],
    },
    {
      name: "E.T. the Extra-Terrestrial",
      image: "et-the-extra-terrestrial.jpg",
      alternatives: [],
    },
    {
      name: "Back to the Future",
      image: "back-to-the-future.jpg",
      alternatives: [],
    },
    {
      name: "Ghostbusters",
      image: "ghostbusters.jpg",
      alternatives: [],
    },
    {
      name: "Indiana Jones: Raiders of the Lost Ark",
      image: "indiana-jones-raiders-of-the-lost-ark.jpg",
      alternatives: [],
    },
    {
      name: "Terminator 2: Judgment Day",
      image: "terminator-2-judgment-day.jpg",
      alternatives: [],
    },
    {
      name: "Alien",
      image: "alien.jpg",
      alternatives: [],
    },
    {
      name: "Top Gun",
      image: "top-gun.jpg",
      alternatives: [],
    },
    {
      name: "The Breakfast Club",
      image: "the-breakfast-club.jpg",
      alternatives: [],
    },
    {
      name: "Home Alone",
      image: "home-alone.jpg",
      alternatives: [],
    },
    {
      name: "Rocky",
      image: "rocky.jpg",
      alternatives: [],
    },
    {
      name: "The Wizard of Oz",
      image: "the-wizard-of-oz.jpg",
      alternatives: [],
    },
    {
      name: "Casablanca",
      image: "casablanca.jpg",
      alternatives: [],
    },
    {
      name: "Gone With the Wind",
      image: "gone-with-the-wind.jpg",
      alternatives: [],
    },
    {
      name: "The Sound of Music",
      image: "the-sound-of-music.jpg",
      alternatives: [],
    },
    {
      name: "Despicable Me",
      image: "despicable-me.jpg",
      alternatives: [],
    },
    {
      name: "Spirited Away",
      image: "spirited-away.jpg",
      alternatives: [],
    },
    {
      name: "Avatar",
      image: "avatar.jpg",
      alternatives: [],
    },
    {
      name: "Superman (1978)",
      image: "superman-1978.jpg",
      alternatives: [],
    },
    {
      name: "The Empire Strikes Back",
      image: "the-empire-strikes-back.jpg",
      alternatives: [],
    },
    {
      name: "It (2017)",
      image: "it-2017.jpg",
      alternatives: [],
    },
    {
      name: "Halloween (1978)",
      image: "halloween-1978.jpg",
      alternatives: [],
    },
    {
      name: "Joker (2019)",
      image: "joker-2019.jpg",
      alternatives: [],
    },
    {
      name: "Barbie (2023)",
      image: "barbie-2023.jpg",
      alternatives: [],
    },
    {
      name: "Oppenheimer (2023)",
      image: "oppenheimer-2023.jpg",
      alternatives: [],
    },
    {
      name: "Frozen II",
      image: "frozen-ii.jpg",
      alternatives: [],
    },
    {
      name: "The Lord of the Rings: The Return of the King",
      image: "the-lord-of-the-rings-the-return-of-the-king.jpg",
      alternatives: [],
    },
  ],
};

const BooksCategory: CategoryMetadata = {
  name: "Books",
  folder: "books",
  examples: [
    {
      name: "Harry Potter and the Sorcerer's Stone",
      image: "harry-potter-and-the-sorcerers-stone.jpg",
      alternatives: [],
    },
    {
      name: "The Great Gatsby",
      image: "the-great-gatsby.jpg",
      alternatives: [],
    },
    {
      name: "1984",
      image: "1984.jpg",
      alternatives: [],
    },
    {
      name: "To Kill a Mockingbird",
      image: "to-kill-a-mockingbird.jpg",
      alternatives: [],
    },
    {
      name: "The Catcher in the Rye",
      image: "the-catcher-in-the-rye.jpg",
      alternatives: [],
    },
    {
      name: "The Lord of the Rings",
      image: "the-lord-of-the-rings.jpg",
      alternatives: [],
    },
    {
      name: "The Hobbit",
      image: "the-hobbit.jpg",
      alternatives: [],
    },
    {
      name: "The Hunger Games",
      image: "the-hunger-games.jpg",
      alternatives: [],
    },
    {
      name: "Twilight",
      image: "twilight.jpg",
      alternatives: [],
    },
    {
      name: "The Da Vinci Code",
      image: "the-da-vinci-code.jpg",
      alternatives: [],
    },
    {
      name: "A Game of Thrones",
      image: "a-game-of-thrones.jpg",
      alternatives: [],
    },
    {
      name: "The Chronicles of Narnia",
      image: "the-chronicles-of-narnia.jpg",
      alternatives: [],
    },
    {
      name: "The Lion the Witch and the Wardrobe",
      image: "the-lion-the-witch-and-the-wardrobe.jpg",
      alternatives: [],
    },
    {
      name: "Pride and Prejudice",
      image: "pride-and-prejudice.jpg",
      alternatives: [],
    },
    {
      name: "Animal Farm",
      image: "animal-farm.jpg",
      alternatives: [],
    },
    {
      name: "The Lord of the Flies",
      image: "the-lord-of-the-flies.jpg",
      alternatives: [],
    },
    {
      name: "Fahrenheit 451",
      image: "fahrenheit-451.jpg",
      alternatives: [],
    },
    {
      name: "The Outsiders",
      image: "the-outsiders.jpg",
      alternatives: [],
    },
    {
      name: "The Giver",
      image: "the-giver.jpg",
      alternatives: [],
    },
    {
      name: "The Handmaid's Tale",
      image: "the-handmaids-tale.jpg",
      alternatives: [],
    },
    {
      name: "The Shining",
      image: "the-shining.jpg",
      alternatives: [],
    },
    {
      name: "It",
      image: "it.jpg",
      alternatives: [],
    },
    {
      name: "The Hitchhiker's Guide to the Galaxy",
      image: "the-hitchhikers-guide-to-the-galaxy.jpg",
      alternatives: [],
    },
    {
      name: "Dune",
      image: "dune.jpg",
      alternatives: [],
    },
    {
      name: "Dracula",
      image: "dracula.jpg",
      alternatives: [],
    },
    {
      name: "Frankenstein",
      image: "frankenstein.jpg",
      alternatives: [],
    },
    {
      name: "The Silence of the Lambs",
      image: "the-silence-of-the-lambs.jpg",
      alternatives: [],
    },
    {
      name: "The Girl with the Dragon Tattoo",
      image: "the-girl-with-the-dragon-tattoo.jpg",
      alternatives: [],
    },
    {
      name: "The Fault in Our Stars",
      image: "the-fault-in-our-stars.jpg",
      alternatives: [],
    },
    {
      name: "Life of Pi",
      image: "life-of-pi.jpg",
      alternatives: [],
    },
    {
      name: "The Alchemist",
      image: "the-alchemist.jpg",
      alternatives: [],
    },
    {
      name: "Jane Eyre",
      image: "jane-eyre.jpg",
      alternatives: [],
    },
    {
      name: "Wuthering Heights",
      image: "wuthering-heights.jpg",
      alternatives: [],
    },
    {
      name: "The Color Purple",
      image: "the-color-purple.jpg",
      alternatives: [],
    },
    {
      name: "The Adventures of Huckleberry Finn",
      image: "the-adventures-of-huckleberry-finn.jpg",
      alternatives: [],
    },
    {
      name: "Moby-Dick",
      image: "moby-dick.jpg",
      alternatives: [],
    },
    {
      name: "The Odyssey",
      image: "the-odyssey.jpg",
      alternatives: [],
    },
    {
      name: "The Iliad",
      image: "the-iliad.jpg",
      alternatives: [],
    },
    {
      name: "War and Peace",
      image: "war-and-peace.jpg",
      alternatives: [],
    },
    {
      name: "The Old Man and the Sea",
      image: "the-old-man-and-the-sea.jpg",
      alternatives: [],
    },
    {
      name: "The Little Prince",
      image: "the-little-prince.jpg",
      alternatives: [],
    },
    {
      name: "Brave New World",
      image: "brave-new-world.jpg",
      alternatives: [],
    },
    {
      name: "The Kite Runner",
      image: "the-kite-runner.jpg",
      alternatives: [],
    },
    {
      name: "The Book Thief",
      image: "the-book-thief.jpg",
      alternatives: [],
    },
    {
      name: "Charlotte's Web",
      image: "charlottes-web.jpg",
      alternatives: [],
    },
    {
      name: "Green Eggs and Ham",
      image: "green-eggs-and-ham.jpg",
      alternatives: [],
    },
    {
      name: "The Cat in the Hat",
      image: "the-cat-in-the-hat.jpg",
      alternatives: [],
    },
    {
      name: "The Very Hungry Caterpillar",
      image: "the-very-hungry-caterpillar.jpg",
      alternatives: [],
    },
    {
      name: "Where the Wild Things Are",
      image: "where-the-wild-things-are.jpg",
      alternatives: [],
    },
  ],
};

const DisneyChannelOriginalMoviesCategory: CategoryMetadata = {
  name: "Disney Channel Original Movies",
  folder: "disney-channel-original-movies",
  examples: [
    {
      name: "High School Musical",
      image: "high-school-musical.jpg",
      alternatives: [],
    },
    {
      name: "Camp Rock",
      image: "camp-rock.jpg",
      alternatives: [],
    },
    {
      name: "The Cheetah Girls",
      image: "the-cheetah-girls.jpg",
      alternatives: [],
    },
    {
      name: "Halloweentown",
      image: "halloweentown.jpg",
      alternatives: [],
    },
    {
      name: "Descendants",
      image: "descendants.jpg",
      alternatives: [],
    },
    {
      name: "Twitches",
      image: "twitches.jpg",
      alternatives: [],
    },
    {
      name: "Lemonade Mouth",
      image: "lemonade-mouth.jpg",
      alternatives: [],
    },
    {
      name: "Teen Beach Movie",
      image: "teen-beach-movie.jpg",
      alternatives: [],
    },
    {
      name: "Smart House",
      image: "smart-house.jpg",
      alternatives: [],
    },
    {
      name: "Johnny Tsunami",
      image: "johnny-tsunami.jpg",
      alternatives: [],
    },
    {
      name: "Cadet Kelly",
      image: "cadet-kelly.jpg",
      alternatives: [],
    },
    {
      name: "The Luck of the Irish",
      image: "the-luck-of-the-irish.jpg",
      alternatives: [],
    },
    {
      name: "The Proud Family Movie",
      image: "the-proud-family-movie.jpg",
      alternatives: [],
    },
    {
      name: "Kim Possible Movie: So the Drama",
      image: "kim-possible-movie-so-the-drama.jpg",
      alternatives: [],
    },
    {
      name: "Princess Protection Program",
      image: "princess-protection-program.jpg",
      alternatives: [],
    },
    {
      name: "Let It Shine",
      image: "let-it-shine.jpg",
      alternatives: [],
    },
    {
      name: "Jump In!",
      image: "jump-in.jpg",
      alternatives: [],
    },
    {
      name: "Minutemen",
      image: "minutemen.jpg",
      alternatives: [],
    },
    {
      name: "Geek Charming",
      image: "geek-charming.jpg",
      alternatives: [],
    },
    {
      name: "Radio Rebel",
      image: "radio-rebel.jpg",
      alternatives: [],
    },
    {
      name: "Zapped",
      image: "zapped.jpg",
      alternatives: [],
    },
    {
      name: "How to Build a Better Boy",
      image: "how-to-build-a-better-boy.jpg",
      alternatives: [],
    },
    {
      name: "Girl vs. Monster",
      image: "girl-vs-monster.jpg",
      alternatives: [],
    },
    {
      name: "Invisible Sister",
      image: "invisible-sister.jpg",
      alternatives: [],
    },
    {
      name: "Eddie's Million Dollar Cook-Off",
      image: "eddies-million-dollar-cook-off.jpg",
      alternatives: [],
    },
    {
      name: "The Thirteenth Year",
      image: "the-thirteenth-year.jpg",
      alternatives: [],
    },
    {
      name: "The Color of Friendship",
      image: "the-color-of-friendship.jpg",
      alternatives: [],
    },
    {
      name: "Pixel Perfect",
      image: "pixel-perfect.jpg",
      alternatives: [],
    },
    {
      name: "Stuck in the Suburbs",
      image: "stuck-in-the-suburbs.jpg",
      alternatives: [],
    },
    {
      name: "Wendy Wu: Homecoming Warrior",
      image: "wendy-wu-homecoming-warrior.jpg",
      alternatives: [],
    },
    {
      name: "Read It and Weep",
      image: "read-it-and-weep.jpg",
      alternatives: [],
    },
    {
      name: "Zenon: Girl of the 21st Century",
      image: "zenon-girl-of-the-21st-century.jpg",
      alternatives: [],
    },
    {
      name: "Gotta Kick It Up!",
      image: "gotta-kick-it-up.jpg",
      alternatives: [],
    },
    {
      name: "High School Musical 2",
      image: "high-school-musical-2.jpg",
      alternatives: [],
    },
    {
      name: "Dadnapped",
      image: "dadnapped.jpg",
      alternatives: [],
    },
    {
      name: "Camp Rock 2: The Final Jam",
      image: "camp-rock-2-the-final-jam.jpg",
      alternatives: [],
    },
    {
      name: "The Cheetah Girls 2",
      image: "the-cheetah-girls-2.jpg",
      alternatives: [],
    },
    {
      name: "Halloweentown II: Kalabar's Revenge",
      image: "halloweentown-ii-kalabars-revenge.jpg",
      alternatives: [],
    },
    {
      name: "Descendants 2",
      image: "descendants-2.jpg",
      alternatives: [],
    },
    {
      name: "Twitches Too",
      image: "twitches-too.jpg",
      alternatives: [],
    },
    {
      name: "Teen Beach 2",
      image: "teen-beach-2.jpg",
      alternatives: [],
    },
    {
      name: "Zenon: The Zequel",
      image: "zenon-the-zequel.jpg",
      alternatives: [],
    },
    {
      name: "Johnny Kapahala: Back on Board",
      image: "johnny-kapahala-back-on-board.jpg",
      alternatives: [],
    },
    {
      name: "High School Musical 3: Senior Year",
      image: "high-school-musical-3-senior-year.jpg",
      alternatives: [],
    },
    {
      name: "The Cheetah Girls: One World",
      image: "the-cheetah-girls-one-world.jpg",
      alternatives: [],
    },
    {
      name: "Halloweentown High",
      image: "halloweentown-high.jpg",
      alternatives: [],
    },
    {
      name: "Descendants 3",
      image: "descendants-3.jpg",
      alternatives: [],
    },
    {
      name: "Return to Halloweentown",
      image: "return-to-halloweentown.jpg",
      alternatives: [],
    },
    {
      name: "Zenon: Z3",
      image: "zenon-z3.jpg",
      alternatives: [],
    },
  ],
};

const AirportCodesCategory: CategoryMetadata = {
  name: "Airport Codes",
  folder: "airport-codes",
  examples: [
    {
      name: "John F. Kennedy International Airport",
      text: "JFK",
      alternatives: ["John F. Kennedy International Airport"],
    },
    {
      name: "Los Angeles International Airport",
      text: "LAX",
      alternatives: ["Los Angeles International Airport"],
    },
    {
      name: "Hartsfield–Jackson Atlanta International Airport",
      text: "ATL",
      alternatives: ["Hartsfield–Jackson Atlanta International Airport"],
    },
    {
      name: "O'Hare International Airport",
      text: "ORD",
      alternatives: ["O'Hare International Airport"],
    },
    {
      name: "Dallas/Fort Worth International Airport",
      text: "DFW",
      alternatives: ["Dallas/Fort Worth International Airport"],
    },
    {
      name: "Denver International Airport",
      text: "DEN",
      alternatives: ["Denver International Airport"],
    },
    {
      name: "Orlando International Airport",
      text: "MCO",
      alternatives: ["Orlando International Airport"],
    },
    {
      name: "Harry Reid International Airport (Las Vegas)",
      text: "LAS",
      alternatives: ["Harry Reid International Airport (Las Vegas)"],
    },
    {
      name: "Charlotte Douglas International Airport",
      text: "CLT",
      alternatives: ["Charlotte Douglas International Airport"],
    },
    {
      name: "Miami International Airport",
      text: "MIA",
      alternatives: ["Miami International Airport"],
    },
    {
      name: "Seattle–Tacoma International Airport",
      text: "SEA",
      alternatives: ["Seattle–Tacoma International Airport"],
    },
    {
      name: "San Francisco International Airport",
      text: "SFO",
      alternatives: ["San Francisco International Airport"],
    },
    {
      name: "Newark Liberty International Airport",
      text: "EWR",
      alternatives: ["Newark Liberty International Airport"],
    },
    {
      name: "Phoenix Sky Harbor International Airport",
      text: "PHX",
      alternatives: ["Phoenix Sky Harbor International Airport"],
    },
    {
      name: "George Bush Intercontinental Airport (Houston)",
      text: "IAH",
      alternatives: ["George Bush Intercontinental Airport (Houston)"],
    },
    {
      name: "Logan International Airport (Boston)",
      text: "BOS",
      alternatives: ["Logan International Airport (Boston)"],
    },
    {
      name: "Fort Lauderdale–Hollywood International Airport",
      text: "FLL",
      alternatives: ["Fort Lauderdale–Hollywood International Airport"],
    },
    {
      name: "Minneapolis–Saint Paul International Airport",
      text: "MSP",
      alternatives: ["Minneapolis–Saint Paul International Airport"],
    },
    {
      name: "LaGuardia Airport",
      text: "LGA",
      alternatives: ["LaGuardia Airport"],
    },
    {
      name: "Baltimore/Washington International Airport",
      text: "BWI",
      alternatives: ["Baltimore/Washington International Airport"],
    },
    {
      name: "Tampa International Airport",
      text: "TPA",
      alternatives: ["Tampa International Airport"],
    },
    {
      name: "Portland International Airport",
      text: "PDX",
      alternatives: ["Portland International Airport"],
    },
    {
      name: "Detroit Metropolitan Wayne County Airport",
      text: "DTW",
      alternatives: ["Detroit Metropolitan Wayne County Airport"],
    },
    {
      name: "San Diego International Airport",
      text: "SAN",
      alternatives: ["San Diego International Airport"],
    },
    {
      name: "Salt Lake City International Airport",
      text: "SLC",
      alternatives: ["Salt Lake City International Airport"],
    },
    {
      name: "Philadelphia International Airport",
      text: "PHL",
      alternatives: ["Philadelphia International Airport"],
    },
    {
      name: "Austin–Bergstrom International Airport",
      text: "AUS",
      alternatives: ["Austin–Bergstrom International Airport"],
    },
    {
      name: "Washington Dulles International Airport",
      text: "IAD",
      alternatives: ["Washington Dulles International Airport"],
    },
    {
      name: "Chicago Midway International Airport",
      text: "MDW",
      alternatives: ["Chicago Midway International Airport"],
    },
    {
      name: "Nashville International Airport",
      text: "BNA",
      alternatives: ["Nashville International Airport"],
    },
    {
      name: "Raleigh–Durham International Airport",
      text: "RDU",
      alternatives: ["Raleigh–Durham International Airport"],
    },
    {
      name: "San Jose International Airport",
      text: "SJC",
      alternatives: ["San Jose International Airport"],
    },
    {
      name: "Sacramento International Airport",
      text: "SMF",
      alternatives: ["Sacramento International Airport"],
    },
    {
      name: "St. Louis Lambert International Airport",
      text: "STL",
      alternatives: ["St. Louis Lambert International Airport"],
    },
    {
      name: "Milwaukee Mitchell International Airport",
      text: "MKE",
      alternatives: ["Milwaukee Mitchell International Airport"],
    },
    {
      name: "Louis Armstrong New Orleans International Airport",
      text: "MSY",
      alternatives: ["Louis Armstrong New Orleans International Airport"],
    },
    {
      name: "John Glenn Columbus International Airport",
      text: "CMH",
      alternatives: ["John Glenn Columbus International Airport"],
    },
    {
      name: "Palm Beach International Airport",
      text: "PBI",
      alternatives: ["Palm Beach International Airport"],
    },
    {
      name: "Reno–Tahoe International Airport",
      text: "RNO",
      alternatives: ["Reno–Tahoe International Airport"],
    },
    {
      name: "Bradley International Airport (Hartford)",
      text: "BDL",
      alternatives: ["Bradley International Airport (Hartford)"],
    },
    {
      name: "Indianapolis International Airport",
      text: "IND",
      alternatives: ["Indianapolis International Airport"],
    },
    {
      name: "Will Rogers World Airport (Oklahoma City)",
      text: "OKC",
      alternatives: ["Will Rogers World Airport (Oklahoma City)"],
    },
    {
      name: "San Antonio International Airport",
      text: "SAT",
      alternatives: ["San Antonio International Airport"],
    },
    {
      name: "Louisville Muhammad Ali International Airport",
      text: "SDF",
      alternatives: ["Louisville Muhammad Ali International Airport"],
    },
    {
      name: "Buffalo Niagara International Airport",
      text: "BUF",
      alternatives: ["Buffalo Niagara International Airport"],
    },
    {
      name: "Norfolk International Airport",
      text: "ORF",
      alternatives: ["Norfolk International Airport"],
    },
    {
      name: "Birmingham–Shuttlesworth International Airport",
      text: "BHM",
      alternatives: ["Birmingham–Shuttlesworth International Airport"],
    },
    {
      name: "Omaha Eppley Airfield",
      text: "OMA",
      alternatives: ["Omaha Eppley Airfield"],
    },
    {
      name: "Dayton International Airport",
      text: "DAY",
      alternatives: ["Dayton International Airport"],
    },
  ],
};

const BrandSlogansCategory: CategoryMetadata = {
  name: "Brand slogans",
  folder: "brand-slogans",
  examples: [
    {
      name: "Nike",
      text: "Just Do It",
      alternatives: ["Nike"],
    },
    {
      name: "McDonald's",
      text: "I'm Lovin' It",
      alternatives: ["McDonald's"],
    },
    {
      name: "Apple",
      text: "Think Different",
      alternatives: ["Apple"],
    },
    {
      name: "Coca-Cola",
      text: "Taste the Feeling",
      alternatives: ["Coca-Cola"],
    },
    {
      name: "M&M's",
      text: "Melts in Your Mouth Not in Your Hands",
      alternatives: ["M&M's"],
    },
    {
      name: "L'Oréal",
      text: "Because You're Worth It",
      alternatives: ["L'Oréal"],
    },
    {
      name: "Maybelline",
      text: "Maybe She's Born With It Maybe It's _______",
      alternatives: ["Maybelline"],
    },
    {
      name: "Subway",
      text: "Eat Fresh",
      alternatives: ["Subway"],
    },
    {
      name: "Red Bull",
      text: "It Gives You Wings",
      alternatives: ["Red Bull"],
    },
    {
      name: "Snickers",
      text: "You're Not You When You're Hungry",
      alternatives: ["Snickers"],
    },
    {
      name: "Kit Kat",
      text: "Have a Break Have a ________",
      alternatives: ["Kit Kat"],
    },
    {
      name: "KFC",
      text: "Finger Lickin' Good",
      alternatives: ["KFC"],
    },
    {
      name: "Target",
      text: "Expect More Pay Less",
      alternatives: ["Target"],
    },
    {
      name: "State Farm",
      text: "Like a Good Neighbor ________ Is There",
      alternatives: ["State Farm"],
    },
    {
      name: "Folgers",
      text: "The Best Part of Wakin' Up Is ________ in Your Cup",
      alternatives: ["Folgers"],
    },
    {
      name: "Gatorade",
      text: "Is It in You?",
      alternatives: ["Gatorade"],
    },
    {
      name: "Burger King",
      text: "Have It Your Way",
      alternatives: ["Burger King"],
    },
    {
      name: "Gillette",
      text: "The Best a Man Can Get",
      alternatives: ["Gillette"],
    },
    {
      name: "Bounty",
      text: "The Quicker Picker Upper",
      alternatives: ["Bounty"],
    },
    {
      name: "Walmart",
      text: "Save Money Live Better",
      alternatives: ["Walmart"],
    },
    {
      name: "Capital One",
      text: "What's in Your Wallet?",
      alternatives: ["Capital One"],
    },
    {
      name: "Taco Bell",
      text: "Think Outside the Bun",
      alternatives: ["Taco Bell"],
    },
    {
      name: "Verizon",
      text: "Can You Hear Me Now?",
      alternatives: ["Verizon"],
    },
    {
      name: "Lay's",
      text: "Betcha Can't Eat Just One",
      alternatives: ["Lay's"],
    },
    {
      name: "Dunkin'",
      text: "America Runs on ________",
      alternatives: ["Dunkin'"],
    },
    {
      name: "Visa",
      text: "Everywhere You Want to Be",
      alternatives: ["Visa"],
    },
    {
      name: "Sprite",
      text: "Obey Your Thirst",
      alternatives: ["Sprite"],
    },
    {
      name: "Goldfish",
      text: "The Snack That Smiles Back",
      alternatives: ["Goldfish"],
    },
    {
      name: "Dairy Queen",
      text: "Hot Eats Cool Treats",
      alternatives: ["Dairy Queen"],
    },
    {
      name: "Energizer",
      text: "It Keeps Going and Going…",
      alternatives: ["Energizer"],
    },
    {
      name: "BMW",
      text: "The Ultimate Driving Machine",
      alternatives: ["BMW"],
    },
    {
      name: "Budweiser",
      text: "The King of Beers",
      alternatives: ["Budweiser"],
    },
    {
      name: "US Marine Corps",
      text: "The Few The Proud The Marines",
      alternatives: ["US Marine Corps"],
    },
    {
      name: "American Express",
      text: "Don't Leave Home Without It",
      alternatives: ["American Express"],
    },
    {
      name: "PlayStation",
      text: "Live in Your World Play in Ours",
      alternatives: ["PlayStation"],
    },
    {
      name: "Adidas",
      text: "Impossible Is Nothing",
      alternatives: ["Adidas"],
    },
    {
      name: "Mazda",
      text: "Zoom Zoom",
      alternatives: ["Mazda"],
    },
    {
      name: "Papa John's",
      text: "Better Ingredients Better Pizza",
      alternatives: ["Papa John's"],
    },
    {
      name: "Lexus",
      text: "The Relentless Pursuit of Perfection",
      alternatives: ["Lexus"],
    },
    {
      name: "Volkswagen",
      text: "Think Small",
      alternatives: ["Volkswagen"],
    },
    {
      name: "Panasonic",
      text: "Ideas for Life",
      alternatives: ["Panasonic"],
    },
    {
      name: "Avis",
      text: "We Try Harder",
      alternatives: ["Avis"],
    },
    {
      name: "Facebook",
      text: "Move Fast and Break Things",
      alternatives: ["Facebook"],
    },
    {
      name: "EA Games",
      text: "Challenge Everything",
      alternatives: ["EA Games"],
    },
    {
      name: "Yellow Pages",
      text: "Let Your Fingers Do the Walking",
      alternatives: ["Yellow Pages"],
    },
    {
      name: "GE",
      text: "Imagination at Work",
      alternatives: ["GE"],
    },
    {
      name: "Nokia",
      text: "Connecting People",
      alternatives: ["Nokia"],
    },
    {
      name: "Snapple",
      text: "Made From the Best Stuff on Earth",
      alternatives: ["Snapple"],
    },
  ],
};

const TaylorSwiftLyricsCategory: CategoryMetadata = {
  name: "Taylor Swift Lyrics",
  folder: "taylor-swift-lyrics",
  examples: [
    {
      name: "22",
      text: "I don't know about you but I'm feeling _____",
      alternatives: ["22"],
    },
    {
      name: "off",
      text: "Shake it _____",
      alternatives: ["Shake It Off"],
    },
    {
      name: "yes",
      text: "It's a love story, baby just say _____",
      alternatives: ["Love Story"],
    },
    {
      name: "belong",
      text: "Think I know where you _____, think I know it's with me",
      alternatives: ["You Belong With Me"],
    },
    {
      name: "hipsters",
      text: "It feels like a perfect night to dress up like _____",
      alternatives: ["22"],
    },
    {
      name: "back",
      text: "We are never ever getting _____ together",
      alternatives: ["We Are Never Ever Getting Back Together"],
    },
    {
      name: "real",
      text: "This love is difficult but it's _____",
      alternatives: ["Love Story"],
    },
    {
      name: "daydream",
      text: "Darling I'm a nightmare dressed like a _____",
      alternatives: ["Blank Space"],
    },
    {
      name: "confused",
      text: "We're happy, free, ______, and lonely at the same time",
      alternatives: ["22"],
    },
    {
      name: "bad",
      text: "Cause baby now we've got _____ blood",
      alternatives: ["Bad Blood"],
    },
    {
      name: "party",
      text: "See the lights, see the ______, the ball gowns",
      alternatives: ["Love Story"],
    },
    {
      name: "style",
      text: "We never go out of _____",
      alternatives: ["Style"],
    },
    {
      name: "space",
      text: "I've got a blank _____ baby and I'll write your name",
      alternatives: ["Blank Space"],
    },
    {
      name: "problem",
      text: "It's me, hi, I'm the ______, it's me",
      alternatives: ["Anti-Hero"],
    },
    {
      name: "bullet",
      text: "Band-Aids don't fix _____ holes",
      alternatives: ["Bad Blood"],
    },
    {
      name: "well",
      text: "I remember it all too _____",
      alternatives: ["All Too Well"],
    },
    {
      name: "things",
      text: "I could show you incredible _____",
      alternatives: ["Blank Space"],
    },
    {
      name: "trouble",
      text: "I knew you were _____ when you walked in",
      alternatives: ["I Knew You Were Trouble"],
    },
    {
      name: "letter",
      text: "You were Romeo, I was a scarlet _____",
      alternatives: ["Love Story"],
    },
    {
      name: "James Dean",
      text: "You got that ______ _____ daydream look in your eye",
      alternatives: ["Style"],
    },
    {
      name: "alone",
      text: "Romeo, save me, I've been feeling so _____",
      alternatives: ["Love Story"],
    },
    {
      name: "dead-end",
      text: "Loving him is like driving a new Maserati down a _______ street",
      alternatives: ["Red"],
    },
    {
      name: "promise",
      text: "You call me up again just to break me like a _____",
      alternatives: ["All Too Well"],
    },
    {
      name: "sunset",
      text: "Say you'll remember me standing in a nice dress staring at the _____ babe",
      alternatives: ["Wildest Dreams"],
    },
    {
      name: "needed",
      text: "And I forget about you long enough to forget why I _____ to",
      alternatives: ["All Too Well"],
    },
    {
      name: "New York",
      text: "Welcome to ______, it's been waiting for you",
      alternatives: ["Welcome to New York"],
    },
    {
      name: "disposition",
      text: "Oh, your sweet _____ and my wide-eyed gaze",
      alternatives: ["All Too Well"],
    },
    {
      name: "firework",
      text: "I'm captivated by you, baby, like a _____ show",
      alternatives: ["Sparks Fly"],
    },
    {
      name: "fearless",
      text: "You take my hand and drag me headfirst, _____",
      alternatives: ["Fearless"],
    },
    {
      name: "smile",
      text: "Cause I see sparks fly whenever you _____",
      alternatives: ["Sparks Fly"],
    },
    {
      name: "else",
      text: "Please don't be in love with someone _____",
      alternatives: ["Enchanted"],
    },
    {
      name: "crashed",
      text: "Long live the walls we _____ through",
      alternatives: ["Long Live"],
    },
    {
      name: "changed",
      text: "All I know since yesterday is everything has _____",
      alternatives: ["Everything Has Changed"],
    },
    {
      name: "cafe",
      text: "On a Wednesday in a ______, I watched it begin again",
      alternatives: ["Begin Again"],
    },
    {
      name: "Hello",
      text: "'Cause all I know is we said, ______ And your eyes look like coming home",
      alternatives: ["Everything Has Changed"],
    },
    {
      name: "sad",
      text: "I'm shining like fireworks over your _____ empty town",
      alternatives: ["Dear John"],
    },
    {
      name: "best friend",
      text: "Say my name and everything just stops; I don't want you like a ____ _____",
      alternatives: ["Dress"],
    },
    {
      name: "you",
      text: "Can I go where _____ go?",
      alternatives: ["Lover"],
    },
    {
      name: "ricochet",
      text: "Look at how my tears ______",
      alternatives: ["my tears ricochet"],
    },
    {
      name: "New Year's Day",
      text: "I want your midnights, but I'll be cleanin' up bottles with you on ____ ____ ____",
      alternatives: ["New Year's Day"],
    },
    {
      name: "ours",
      text: "People throw rocks at things that shine but they can't take what's _____",
      alternatives: ["Ours"],
    },
    {
      name: "crowded",
      text: "Now, I'm standin' alone in a ______ room and we're not speakin'",
      alternatives: ["The Story of Us"],
    },
    {
      name: "home",
      text: "You can feel it on the way _____",
      alternatives: ["You Are In Love"],
    },
    {
      name: "lyin'",
      text: "I'm a crumpled up piece of paper _____ here",
      alternatives: ["All Too Well (10 Minute Version)"],
    },
    {
      name: "narcissist",
      text: "I never trust a _______, but they love me",
      alternatives: ["I Did Something Bad"],
    },
    {
      name: "lovers",
      text: "I'll get older, but your ______ stay my age",
      alternatives: ["All Too Well (10 Minute Version)"],
    },
    {
      name: "archer",
      text: "I've been the ______, I've been the prey",
      alternatives: ["The Archer"],
    },
    {
      name: "streets",
      text: "I'm walking fast through the traffic lights, busy _____ and busy lives",
      alternatives: ["State of Grace"],
    },
    {
      name: "cannonball",
      text: "You come around and the armor falls, Pierce the room like a ________",
      alternatives: ["State of Grace"],
    },
    {
      name: "sleepless",
      text: "Two headlights shine through the _______ night and I will get you, get you alone",
      alternatives: ["Treacherous"],
    },
  ],
};

const RealityTvShowsCategory: CategoryMetadata = {
  name: "Reality tv shows",
  folder: "reality-tv-shows",
  examples: [
    { name: "Survivor", image: "survivor.jpg", alternatives: [] },
    { name: "The Bachelor", image: "the-bachelor.jpg", alternatives: [] },
    { name: "American Idol", image: "american-idol.jpg", alternatives: [] },
    { name: "The Voice", image: "the-voice.jpg", alternatives: [] },
    { name: "Big Brother", image: "big-brother.jpg", alternatives: [] },
    {
      name: "The Bachelorette",
      image: "the-bachelorette.jpg",
      alternatives: [],
    },
    {
      name: "Keeping Up with the Kardashians",
      image: "keeping-up-with-the-kardashians.jpg",
      alternatives: [],
    },
    // {
    //   name: "The Real Housewives of Beverly Hills",
    //   image: "the-real-housewives-of-beverly-hills.jpg",
    //   alternatives: [],
    // },
    {
      name: "The Real Housewives of New York City",
      image: "the-real-housewives-of-new-york-city.jpg",
      alternatives: [],
    },
    {
      name: "RuPaul's Drag Race",
      image: "rupauls-drag-race.jpg",
      alternatives: [],
    },
    {
      name: "The Amazing Race",
      image: "the-amazing-race.jpg",
      alternatives: [],
    },
    { name: "Top Chef", image: "top-chef.jpg", alternatives: [] },
    { name: "MasterChef", image: "masterchef.jpg", alternatives: [] },
    { name: "Hell's Kitchen", image: "hells-kitchen.jpg", alternatives: [] },
    {
      name: "The Great British Bake Off",
      image: "the-great-british-bake-off.jpg",
      alternatives: [],
    },
    { name: "Love Island", image: "love-island.jpg", alternatives: [] },
    { name: "Queer Eye", image: "queer-eye.jpg", alternatives: [] },
    { name: "Jersey Shore", image: "jersey-shore.jpg", alternatives: [] },
    { name: "Shark Tank", image: "shark-tank.jpg", alternatives: [] },
    { name: "Project Runway", image: "project-runway.jpg", alternatives: [] },
    { name: "Dance Moms", image: "dance-moms.jpg", alternatives: [] },
    {
      name: "So You Think You Can Dance",
      image: "so-you-think-you-can-dance.jpg",
      alternatives: [],
    },
    {
      name: "America's Next Top Model",
      image: "americas-next-top-model.jpg",
      alternatives: [],
    },
    { name: "The Real World", image: "the-real-world.jpg", alternatives: [] },
    {
      name: "Married at First Sight",
      image: "married-at-first-sight.jpg",
      alternatives: [],
    },
    { name: "The Circle", image: "the-circle.jpg", alternatives: [] },
    {
      name: "Too Hot to Handle",
      image: "too-hot-to-handle.jpg",
      alternatives: [],
    },
    { name: "Love Is Blind", image: "love-is-blind.jpg", alternatives: [] },
    {
      name: "Vanderpump Rules",
      image: "vanderpump-rules.jpg",
      alternatives: [],
    },
    {
      name: "Dancing with the Stars",
      image: "dancing-with-the-stars.jpg",
      alternatives: [],
    },
    { name: "Catfish", image: "catfish.jpg", alternatives: [] },
    {
      name: "Undercover Boss",
      image: "undercover-boss.jpg",
      alternatives: [],
    },
    {
      name: "Kitchen Nightmares",
      image: "kitchen-nightmares.jpg",
      alternatives: [],
    },
    { name: "Fear Factor", image: "fear-factor.jpg", alternatives: [] },
    { name: "Wife Swap", image: "wife-swap.jpg", alternatives: [] },
    { name: "Bar Rescue", image: "bar-rescue.jpg", alternatives: [] },
    { name: "Pawn Stars", image: "pawn-stars.jpg", alternatives: [] },
    { name: "Storage Wars", image: "storage-wars.jpg", alternatives: [] },
    {
      name: "The Simple Life",
      image: "the-simple-life.jpg",
      alternatives: [],
    },
    { name: "The Osbournes", image: "the-osbournes.jpg", alternatives: [] },
    { name: "The Hills", image: "the-hills.jpg", alternatives: [] },
    { name: "Laguna Beach", image: "laguna-beach.jpg", alternatives: [] },
    {
      name: "My Super Sweet 16",
      image: "my-super-sweet-16.jpg",
      alternatives: [],
    },
    {
      name: "Deadliest Catch",
      image: "deadliest-catch.jpg",
      alternatives: [],
    },
    { name: "Ink Master", image: "ink-master.jpg", alternatives: [] },
    { name: "Below Deck", image: "below-deck.jpg", alternatives: [] },
    { name: "90 Day Fiancé", image: "90-day-fiance.jpg", alternatives: [] },
  ],
};

const TheOfficeCategory: CategoryMetadata = {
  name: "The Office",
  folder: "the-office",
  examples: [
    { name: "Michael Scott", image: "michael-scott.jpg", alternatives: [] },
    { name: "Dwight Schrute", image: "dwight-schrute.jpg", alternatives: [] },
    { name: "Jim Halpert", image: "jim-halpert.jpg", alternatives: [] },
    { name: "Pam Beesly", image: "pam-beesly.jpg", alternatives: [] },
    { name: "Angela Martin", image: "angela-martin.jpg", alternatives: [] },
    { name: "Kevin Malone", image: "kevin-malone.jpg", alternatives: [] },
    { name: "Oscar Martinez", image: "oscar-martinez.jpg", alternatives: [] },
    { name: "Stanley Hudson", image: "stanley-hudson.jpg", alternatives: [] },
    { name: "Phyllis Vance", image: "phyllis-vance.jpg", alternatives: [] },
    { name: "Ryan Howard", image: "ryan-howard.jpg", alternatives: [] },
    { name: "Kelly Kapoor", image: "kelly-kapoor.jpg", alternatives: [] },
    { name: "Creed Bratton", image: "creed-bratton.jpg", alternatives: [] },
    {
      name: "Meredith Palmer",
      image: "meredith-palmer.jpg",
      alternatives: [],
    },
    {
      name: "Toby Flenderson",
      image: "toby-flenderson.jpg",
      alternatives: [],
    },
    { name: "Darryl Philbin", image: "darryl-philbin.jpg", alternatives: [] },
    { name: "Andy Bernard", image: "andy-bernard.jpg", alternatives: [] },
    { name: "Erin Hannon", image: "erin-hannon.jpg", alternatives: [] },
    { name: "Jan Levinson", image: "jan-levinson.jpg", alternatives: [] },
    { name: "David Wallace", image: "david-wallace.jpg", alternatives: [] },
    { name: "Holly Flax", image: "holly-flax.jpg", alternatives: [] },
    { name: "Roy Anderson", image: "roy-anderson.jpg", alternatives: [] },
    { name: "Gabe Lewis", image: "gabe-lewis.jpg", alternatives: [] },
    { name: "Clark Green", image: "clark-green.jpg", alternatives: [] },
    { name: "Pete Miller", image: "pete-miller.jpg", alternatives: [] },
    { name: "Nellie Bertram", image: "nellie-bertram.jpg", alternatives: [] },
    {
      name: "Deangelo Vickers",
      image: "deangelo-vickers.jpg",
      alternatives: [],
    },
    {
      name: "Robert California",
      image: "robert-california.jpg",
      alternatives: [],
    },
    {
      name: "Karen Filippelli",
      image: "karen-filippelli.jpg",
      alternatives: [],
    },
    { name: "Jo Bennett", image: "jo-bennett.jpg", alternatives: [] },
    { name: "Todd Packer", image: "todd-packer.jpg", alternatives: [] },
    { name: "Charles Miner", image: "charles-miner.jpg", alternatives: [] },
    { name: "Mose Schrute", image: "mose-schrute.jpg", alternatives: [] },
    { name: "Hank Tate", image: "hank-tate.jpg", alternatives: [] },
    { name: "Josh Porter", image: "josh-porter.jpg", alternatives: [] },
    { name: "Kathy Simms", image: "kathy-simms.jpg", alternatives: [] },
    { name: "Helene Beesly", image: "helene-beesly.jpg", alternatives: [] },
    { name: "Bob Vance", image: "bob-vance.jpg", alternatives: [] },
    { name: "Ben Franklin", image: "ben-franklin.jpg", alternatives: [] },
    {
      name: "Senator Robert Lipton",
      image: "senator-robert-lipton.jpg",
      alternatives: [],
    },
    { name: "Val Johnson", image: "val-johnson.jpg", alternatives: [] },
    { name: "Donna Newton", image: "donna-newton.jpg", alternatives: [] },
    {
      name: "AJ (Holly's boyfriend)",
      image: "aj-hollys-boyfriend.jpg",
      alternatives: [],
    },
    {
      name: "Sasha Flenderson",
      image: "sasha-flenderson.jpg",
      alternatives: [],
    },
    {
      name: "Esther Bruegger",
      image: "esther-bruegger.jpg",
      alternatives: [],
    },
    { name: "Trevor Bortmen", image: "trevor-bortmen.jpg", alternatives: [] },
    { name: "Isabel Poreba", image: "isabel-poreba.jpg", alternatives: [] },
    {
      name: "Jessica (Andy's girlfriend)",
      image: "jessica-andys-girlfriend.jpg",
      alternatives: [],
    },
  ],
};

const ThanksgivingCategory: CategoryMetadata = {
  name: "Thanksgiving",
  folder: "thanksgiving",
  examples: [
    { name: "Turkey", image: "turkey.jpg", alternatives: [] },
    { name: "Stuffing", image: "stuffing.jpg", alternatives: [] },
    {
      name: "Mashed Potatoes",
      image: "mashed-potatoes.jpg",
      alternatives: [],
    },
    { name: "Gravy", image: "gravy.jpg", alternatives: [] },
    {
      name: "Cranberry Sauce",
      image: "cranberry-sauce.jpg",
      alternatives: [],
    },
    {
      name: "Green Bean Casserole",
      image: "green-bean-casserole.jpg",
      alternatives: [],
    },
    { name: "Mac and Cheese", image: "mac-and-cheese.jpg", alternatives: [] },
    { name: "Pumpkin Pie", image: "pumpkin-pie.jpg", alternatives: [] },
    { name: "Apple Pie", image: "apple-pie.jpg", alternatives: [] },
    {
      name: "Sweet Potato Casserole",
      image: "sweet-potato-casserole.jpg",
      alternatives: [],
    },
    { name: "Cornbread", image: "cornbread.jpg", alternatives: [] },
    {
      name: "Roasted Vegetables",
      image: "roasted-vegetables.jpg",
      alternatives: [],
    },
    { name: "Dinner Rolls", image: "dinner-rolls.jpg", alternatives: [] },
    { name: "Turkey Carving", image: "turkey-carving.jpg", alternatives: [] },
    { name: "Friendsgiving", image: "friendsgiving.jpg", alternatives: [] },
    { name: "Family", image: "family.jpg", alternatives: [] },
    {
      name: "Watching Football",
      image: "watching-football.jpg",
      alternatives: [],
    },
    {
      name: "Macy's Thanksgiving Day Parade",
      image: "macys-thanksgiving-day-parade.jpg",
      alternatives: [],
    },
    {
      name: "Black Friday Shopping",
      image: "black-friday-shopping.jpg",
      alternatives: [],
    },
    { name: "Leftovers", image: "leftovers.jpg", alternatives: [] },
    { name: "Kid's Table", image: "kids-table.jpg", alternatives: [] },
    { name: "Cornucopia", image: "cornucopia.jpg", alternatives: [] },
    { name: "Tablecloth", image: "tablecloth.jpg", alternatives: [] },
    {
      name: "Wishbone Tradition",
      image: "wishbone-tradition.jpg",
      alternatives: [],
    },
    {
      name: "Post-Dinner Nap",
      image: "post-dinner-nap.jpg",
      alternatives: [],
    },
    { name: "Board Games", image: "board-games.jpg", alternatives: [] },
    {
      name: "Watching Holiday Movies",
      image: "watching-holiday-movies.jpg",
      alternatives: [],
    },
    { name: "Baked Ham", image: "baked-ham.jpg", alternatives: [] },
    {
      name: "Brussels Sprouts",
      image: "brussels-sprouts.jpg",
      alternatives: [],
    },
    { name: "Pecan Pie", image: "pecan-pie.jpg", alternatives: [] },
    { name: "Autumn Candles", image: "autumn-candles.jpg", alternatives: [] },
    { name: "Cider", image: "cider.jpg", alternatives: [] },
    {
      name: "Seasonal Cocktails",
      image: "seasonal-cocktails.jpg",
      alternatives: [],
    },
    { name: "Traveling", image: "traveling.jpg", alternatives: [] },
    {
      name: "Checking the Turkey",
      image: "checking-the-turkey.JPG",
      alternatives: [],
    },
    { name: "Kitchen", image: "kitchen.jpg", alternatives: [] },
    {
      name: "Turkey Trot Races",
      image: "turkey-trot-races.jpg",
      alternatives: [],
    },
    { name: "Fireplace Time", image: "fireplace-time.jpg", alternatives: [] },
    { name: "Fall Wreaths", image: "fall-wreaths.jpg", alternatives: [] },
    { name: "Stuffing Balls", image: "stuffing-balls.jpg", alternatives: [] },
    {
      name: "Maple-Glazed Carrots",
      image: "maple-glazed-carrots.jpg",
      alternatives: [],
    },
    {
      name: "Butternut Squash Soup",
      image: "butternut-squash-soup.jpg",
      alternatives: [],
    },
    {
      name: "Charcuterie Boards",
      image: "charcuterie-boards.jpg",
      alternatives: [],
    },
    { name: "Deviled Eggs", image: "deviled-eggs.jpg", alternatives: [] },
    { name: "Cozy Sweater", image: "cozy-sweater.jpg", alternatives: [] },
    { name: "Gratitude List", image: "gratitude-list.png", alternatives: [] },
    {
      name: "Setting the table",
      image: "setting-the-table.jpg",
      alternatives: [],
    },
  ],
};

const DogsCategory: CategoryMetadata = {
  name: "Dogs",
  folder: "dogs",
  examples: [
    {
      name: "Labrador Retriever",
      image: "labrador-retriever.jpg",
      alternatives: [],
    },
    {
      name: "Golden Retriever",
      image: "golden-retriever.jpg",
      alternatives: [],
    },
    {
      name: "German Shepherd",
      image: "german-shepherd.jpg",
      alternatives: [],
    },
    { name: "French Bulldog", image: "french-bulldog.jpg", alternatives: [] },
    { name: "Poodle", image: "poodle.jpg", alternatives: [] },
    { name: "Bulldog", image: "bulldog.jpg", alternatives: [] },
    { name: "Beagle", image: "beagle.jpg", alternatives: [] },
    { name: "Rottweiler", image: "rottweiler.jpg", alternatives: [] },
    {
      name: "Yorkshire Terrier",
      image: "yorkshire-terrier.jpg",
      alternatives: [],
    },
    { name: "Dachshund", image: "dachshund.jpg", alternatives: [] },
    { name: "Boxer", image: "boxer.jpg", alternatives: [] },
    { name: "Siberian Husky", image: "siberian-husky.jpg", alternatives: [] },
    {
      name: "Australian Shepherd",
      image: "australian-shepherd.jpg",
      alternatives: [],
    },
    { name: "Shih Tzu", image: "shih-tzu.jpg", alternatives: [] },
    {
      name: "Doberman Pinscher",
      image: "doberman-pinscher.jpg",
      alternatives: [],
    },
    { name: "Great Dane", image: "great-dane.jpg", alternatives: [] },
    {
      name: "Pembroke Welsh Corgi",
      image: "pembroke-welsh-corgi.jpg",
      alternatives: [],
    },
    {
      name: "Miniature Schnauzer",
      image: "miniature-schnauzer.jpg",
      alternatives: [],
    },
    { name: "Havanese", image: "havanese.jpg", alternatives: [] },
    {
      name: "Bernese Mountain Dog",
      image: "bernese-mountain-dog.jpg",
      alternatives: [],
    },
    {
      name: "Cavalier King Charles Spaniel",
      image: "cavalier-king-charles-spaniel.jpg",
      alternatives: [],
    },
    {
      name: "Shetland Sheepdog",
      image: "shetland-sheepdog.jpg",
      alternatives: [],
    },
    { name: "Boston Terrier", image: "boston-terrier.jpg", alternatives: [] },
    { name: "Pomeranian", image: "pomeranian.jpg", alternatives: [] },
    { name: "Border Collie", image: "border-collie.jpg", alternatives: [] },
    { name: "Bichon Frise", image: "bichon-frise.jpg", alternatives: [] },
    { name: "Shiba Inu", image: "shiba-inu.jpg", alternatives: [] },
    { name: "Maltese", image: "maltese.jpg", alternatives: [] },
    { name: "Cocker Spaniel", image: "cocker-spaniel.jpg", alternatives: [] },
    { name: "Chihuahua", image: "chihuahua.jpg", alternatives: [] },
    {
      name: "English Springer Spaniel",
      image: "english-springer-spaniel.jpg",
      alternatives: [],
    },
    { name: "Goldendoodle", image: "goldendoodle.jpg", alternatives: [] },
    { name: "Vizsla", image: "vizsla.jpg", alternatives: [] },
    { name: "Cane Corso", image: "cane-corso.jpg", alternatives: [] },
    { name: "Newfoundland", image: "newfoundland.jpg", alternatives: [] },
    { name: "Weimaraner", image: "weimaraner.jpg", alternatives: [] },
    { name: "Akita", image: "akita.jpg", alternatives: [] },
    { name: "Samoyed", image: "samoyed.jpg", alternatives: [] },
    { name: "Irish Setter", image: "irish-setter.jpg", alternatives: [] },
    { name: "Greyhound", image: "greyhound.jpg", alternatives: [] },
    { name: "Whippet", image: "whippet.jpg", alternatives: [] },
    {
      name: "Australian Cattle Dog",
      image: "australian-cattle-dog.jpg",
      alternatives: [],
    },
    { name: "Bloodhound", image: "bloodhound.jpg", alternatives: [] },
    {
      name: "Alaskan Malamute",
      image: "alaskan-malamute.jpg",
      alternatives: [],
    },
    { name: "Saint Bernard", image: "saint-bernard.jpg", alternatives: [] },
    {
      name: "Portuguese Water Dog",
      image: "portuguese-water-dog.jpg",
      alternatives: [],
    },
    {
      name: "Italian Greyhound",
      image: "italian-greyhound.jpg",
      alternatives: [],
    },
    {
      name: "Rhodesian Ridgeback",
      image: "rhodesian-ridgeback.jpg",
      alternatives: [],
    },
    {
      name: "American Eskimo Dog",
      image: "american-eskimo-dog.jpg",
      alternatives: [],
    },
  ],
};

const HorsesCategory: CategoryMetadata = {
  name: "Horses",
  folder: "horses",
  examples: [
    { name: "Saddles", image: "saddles.jpg", alternatives: [] },
    { name: "Reins", image: "reins.jpg", alternatives: [] },
    { name: "Paint Horse", image: "paint-horse.jpg", alternatives: [] },
    { name: "Mustang", image: "mustang.jpg", alternatives: [] },
    { name: "Clydesdale", image: "clydesdale.jpg", alternatives: [] },
    { name: "Friesian", image: "friesian.jpg", alternatives: [] },
    { name: "Cowboy", image: "cowboy.jpg", alternatives: [] },
    { name: "Blanket", image: "blanket.JPG", alternatives: [] },
    { name: "Horse Racing", image: "horse-racing.jpg", alternatives: [] },
    { name: "Show Jumping", image: "show-jumping.jpg", alternatives: [] },
    { name: "Dressage", image: "dressage.jpg", alternatives: [] },
    { name: "Barrel Racing", image: "barrel-racing.jpg", alternatives: [] },
    { name: "Rodeo Riding", image: "rodeo-riding.jpg", alternatives: [] },
    {
      name: "Horseback Riding Lessons",
      image: "horseback-riding-lessons.jpg",
      alternatives: [],
    },
    { name: "Stirrups", image: "stirrups.jpg", alternatives: [] },
    { name: "Bridles", image: "bridles.jpg", alternatives: [] },
    { name: "Horseshoes", image: "horseshoes.jpg", alternatives: [] },
    { name: "Horse Grooming", image: "horse-grooming.jpg", alternatives: [] },
    { name: "Hoof Picks", image: "hoof-picks.jpg", alternatives: [] },
    { name: "Stables", image: "stables.jpeg", alternatives: [] },
    { name: "Barns", image: "barns.jpg", alternatives: [] },
    { name: "Horse Trailers", image: "horse-trailers.jpg", alternatives: [] },
    { name: "Horse Feed", image: "horse-feed.jpg", alternatives: [] },
    { name: "Hay Bales", image: "hay-bales.png", alternatives: [] },
    { name: "Pastures", image: "pastures.jpg", alternatives: [] },
    { name: "Riding Helmets", image: "riding-helmets.jpg", alternatives: [] },
    { name: "Saddle Pads", image: "saddle-pads.jpg", alternatives: [] },
    { name: "Bit", image: "bit.jpg", alternatives: [] },
    { name: "Mane Braiding", image: "mane-braiding.jpg", alternatives: [] },
    { name: "Hoof", image: "hoof.png", alternatives: [] },
    { name: "Foal", image: "foal.jpg", alternatives: [] },
    { name: "Spirit", image: "spirit.jpeg", alternatives: [] },
    { name: "Appaloosa", image: "appaloosa.jpg", alternatives: [] },
    { name: "Maximus", image: "maximus.jpg", alternatives: [] },
    { name: "Bullseye", image: "bullseye.png", alternatives: [] },
    {
      name: "Bojack Horseman",
      image: "bojack-horseman.jpg",
      alternatives: [],
    },
    { name: "Pegasus", image: "pegasus.jpg", alternatives: [] },
    { name: "My Little Pony", image: "my-little-pony.jpg", alternatives: [] },
    { name: "Unicorn", image: "unicorn.jpeg", alternatives: [] },
    { name: "Percheron", image: "percheron.jpg", alternatives: [] },
    { name: "Trail Riding", image: "trail-riding.jpg", alternatives: [] },
    {
      name: "Miniature Horse",
      image: "miniature-horse.jpg",
      alternatives: [],
    },
    {
      name: "Mounted Police Horses",
      image: "mounted-police-horses.jpg",
      alternatives: [],
    },
    {
      name: "Carriage Horses",
      image: "carriage-horses.jpg",
      alternatives: [],
    },
    { name: "Statue", image: "statue.JPG", alternatives: [] },
    { name: "Equine Vets", image: "equine-vets.jpg", alternatives: [] },
    { name: "Blinker", image: "blinker.png", alternatives: [] },
  ],
};

const RomComsCategory: CategoryMetadata = {
  name: "Rom Coms",
  folder: "rom-coms",
  examples: [
    {
      name: "When Harry Met Sally",
      image: "when-harry-met-sally.jpg",
      alternatives: [],
    },
    { name: "Pretty Woman", image: "pretty-woman.jpg", alternatives: [] },
    {
      name: "The Princess Bride",
      image: "the-princess-bride.jpg",
      alternatives: [],
    },
    {
      name: "Sleepless in Seattle",
      image: "sleepless-in-seattle.jpg",
      alternatives: [],
    },
    {
      name: "You've Got Mail",
      image: "youve-got-mail.jpg",
      alternatives: [],
    },
    { name: "Notting Hill", image: "notting-hill.jpg", alternatives: [] },
    {
      name: "10 Things I Hate About You",
      image: "10-things-i-hate-about-you.jpg",
      alternatives: [],
    },
    { name: "Love Actually", image: "love-actually.jpg", alternatives: [] },
    {
      name: "Bridget Jones's Diary",
      image: "bridget-joness-diary.jpg",
      alternatives: [],
    },
    {
      name: "My Big Fat Greek Wedding",
      image: "my-big-fat-greek-wedding.jpg",
      alternatives: [],
    },
    {
      name: "How to Lose a Guy in 10 Days",
      image: "how-to-lose-a-guy-in-10-days.jpg",
      alternatives: [],
    },
    { name: "13 Going on 30", image: "13-going-on-30.jpg", alternatives: [] },
    { name: "The Proposal", image: "the-proposal.jpg", alternatives: [] },
    { name: "Clueless", image: "clueless.jpg", alternatives: [] },
    { name: "Legally Blonde", image: "legally-blonde.jpg", alternatives: [] },
    { name: "50 First Dates", image: "50-first-dates.jpg", alternatives: [] },
    {
      name: "Forgetting Sarah Marshall",
      image: "forgetting-sarah-marshall.jpg",
      alternatives: [],
    },
    {
      name: "The Wedding Singer",
      image: "the-wedding-singer.jpg",
      alternatives: [],
    },
    { name: "Mamma Mia!", image: "mamma-mia.jpg", alternatives: [] },
    { name: "Pretty in Pink", image: "pretty-in-pink.jpg", alternatives: [] },
    {
      name: "Sixteen Candles",
      image: "sixteen-candles.jpg",
      alternatives: [],
    },
    { name: "Roman Holiday", image: "roman-holiday.jpg", alternatives: [] },
    {
      name: "Breakfast at Tiffany's",
      image: "breakfast-at-tiffanys.jpg",
      alternatives: [],
    },
    {
      name: "While You Were Sleeping",
      image: "while-you-were-sleeping.jpg",
      alternatives: [],
    },
    {
      name: "Four Weddings and a Funeral",
      image: "four-weddings-and-a-funeral.jpg",
      alternatives: [],
    },
    { name: "Hitch", image: "hitch.jpg", alternatives: [] },
    { name: "Jerry Maguire", image: "jerry-maguire.jpg", alternatives: [] },
    {
      name: "Shakespeare in Love",
      image: "shakespeare-in-love.jpg",
      alternatives: [],
    },
    { name: "The Holiday", image: "the-holiday.jpg", alternatives: [] },
    {
      name: "Silver Linings Playbook",
      image: "silver-linings-playbook.jpg",
      alternatives: [],
    },
    { name: "La La Land", image: "la-la-land.jpg", alternatives: [] },
    { name: "About Time", image: "about-time.jpg", alternatives: [] },
    {
      name: "Crazy Rich Asians",
      image: "crazy-rich-asians.jpg",
      alternatives: [],
    },
    {
      name: "To All the Boys I've Loved Before",
      image: "to-all-the-boys-ive-loved-before.jpg",
      alternatives: [],
    },
    { name: "The Big Sick", image: "the-big-sick.jpg", alternatives: [] },
    {
      name: "Always Be My Maybe",
      image: "always-be-my-maybe.jpg",
      alternatives: [],
    },
    { name: "Set It Up", image: "set-it-up.jpg", alternatives: [] },
    {
      name: "Music and Lyrics",
      image: "music-and-lyrics.jpg",
      alternatives: [],
    },
    {
      name: "The American President",
      image: "the-american-president.jpg",
      alternatives: [],
    },
    { name: "Moonstruck", image: "moonstruck.jpg", alternatives: [] },
    { name: "Splash", image: "splash.jpg", alternatives: [] },
    {
      name: "The Decoy Bride",
      image: "the-decoy-bride.jpg",
      alternatives: [],
    },
    {
      name: "Nappily Ever After",
      image: "nappily-ever-after.jpg",
      alternatives: [],
    },
    { name: "The Half of It", image: "the-half-of-it.jpg", alternatives: [] },
    { name: "Amelie", image: "amÃ©lie.jpg", alternatives: [] },
  ],
};

const AmusementParksCategory: CategoryMetadata = {
  name: "Amusement Parks",
  folder: "amusement-parks",
  examples: [
    {
      name: "Roller Coaster",
      image: "roller-coaster.jpg",
      alternatives: [],
    },
    {
      name: "Ferris Wheel",
      image: "ferris-wheel.jpg",
      alternatives: [],
    },
    {
      name: "Carousel",
      image: "carousel.jpg",
      alternatives: [],
    },
    {
      name: "Arcade Games",
      image: "arcade-games.jpg",
      alternatives: [],
    },
    {
      name: "Bumper Cars",
      image: "bumper-cars.jpg",
      alternatives: [],
    },
    {
      name: "Cotton Candy",
      image: "cotton-candy.jpg",
      alternatives: [],
    },
    {
      name: "Funnel Cake",
      image: "funnel-cake.jpg",
      alternatives: [],
    },
    {
      name: "Hot Dogs",
      image: "hot-dogs.jpg",
      alternatives: [],
    },
    {
      name: "Ice Cream",
      image: "ice-cream.jpg",
      alternatives: [],
    },
    {
      name: "Popcorn",
      image: "popcorn.jpg",
      alternatives: [],
    },
    {
      name: "Pretzels",
      image: "pretzels.jpg",
      alternatives: [],
    },
    {
      name: "Churros",
      image: "churros.jpg",
      alternatives: [],
    },
    {
      name: "Fireworks Show",
      image: "fireworks-show.jpg",
      alternatives: [],
    },
    {
      name: "Character Meet And Greets",
      image: "character-meet-and-greets.jpg",
      alternatives: [],
    },
    {
      name: "Gift Shop",
      image: "gift-shop.jpg",
      alternatives: [],
    },
    {
      name: "Stuffed Animals",
      image: "stuffed-animals.jpg",
      alternatives: [],
    },
    {
      name: "Log Flume",
      image: "log-flume.jpg",
      alternatives: [],
    },
    {
      name: "Drop Tower",
      image: "drop-tower.jpg",
      alternatives: [],
    },
    {
      name: "Swing Ride",
      image: "swing-ride.jpg",
      alternatives: [],
    },
    {
      name: "Tea Cups",
      image: "tea-cups.jpg",
      alternatives: [],
    },
    {
      name: "Train Ride",
      image: "train-ride.JPG",
      alternatives: [],
    },
    {
      name: "Water Slide",
      image: "water-slide.jpg",
      alternatives: [],
    },
    {
      name: "Haunted House",
      image: "haunted-house.jpg",
      alternatives: [],
    },
    {
      name: "Mini Golf",
      image: "mini-golf.jpg",
      alternatives: [],
    },
    {
      name: "Go Karts",
      image: "go-karts.jpg",
      alternatives: [],
    },
    {
      name: "Bumper Boats",
      image: "bumper-boats.jpg",
      alternatives: [],
    },
    {
      name: "Parades",
      image: "parades.jpg",
      alternatives: [],
    },
    {
      name: "Food Vendors",
      image: "food-vendors.jpg",
      alternatives: [],
    },
    {
      name: "Soda Fountain",
      image: "soda-fountain.jpg",
      alternatives: [],
    },
    {
      name: "Lemonade Stand",
      image: "lemonade-stand.jpg",
      alternatives: [],
    },
    {
      name: "Turkey Legs",
      image: "turkey-legs.jpg",
      alternatives: [],
    },
    {
      name: "Lines",
      image: "lines.jpg",
      alternatives: [],
    },
    {
      name: "Lockers",
      image: "lockers.jpg",
      alternatives: [],
    },
    {
      name: "Park Maps",
      image: "park-maps.jpg",
      alternatives: [],
    },
    {
      name: "Park Mascots",
      image: "park-mascots.jpg",
      alternatives: [],
    },
    {
      name: "Petting Zoo",
      image: "petting-zoo.jpg",
      alternatives: [],
    },
    {
      name: "Funhouse Mirrors",
      image: "funhouse-mirrors.jpg",
      alternatives: [],
    },
    {
      name: "Ride Operators",
      image: "ride-operators.jpg",
      alternatives: [],
    },
    {
      name: "Security Guards",
      image: "security-guards.jpg",
      alternatives: [],
    },
    {
      name: "Caterpillar",
      image: "caterpillar.jpg",
      alternatives: [],
    },
    {
      name: "4d Theater",
      image: "4d-theater.jpg",
      alternatives: [],
    },
    {
      name: "Hayride",
      image: "hayride.jpg",
      alternatives: [],
    },
    {
      name: "Maintenance Crew",
      image: "maintenance-crew.jpg",
      alternatives: [],
    },
  ],
};

const ComediansCategory: CategoryMetadata = {
  name: "Comedians",
  folder: "comedians",
  examples: [
    {
      name: "Jerry Seinfeld",
      image: "jerry-seinfeld.jpg",
      alternatives: [],
    },
    {
      name: "Chris Rock",
      image: "chris-rock.jpg",
      alternatives: [],
    },
    {
      name: "Dave Chappelle",
      image: "dave-chappelle.jpg",
      alternatives: [],
    },
    {
      name: "Kevin Hart",
      image: "kevin-hart.jpg",
      alternatives: [],
    },
    {
      name: "Ellen Degeneres",
      image: "ellen-degeneres.jpg",
      alternatives: [],
    },
    {
      name: "Conan O'Brien",
      image: "conan-obrien.jpg",
      alternatives: [],
    },
    {
      name: "Jimmy Fallon",
      image: "jimmy-fallon.jpg",
      alternatives: [],
    },
    {
      name: "Jimmy Kimmel",
      image: "jimmy-kimmel.jpg",
      alternatives: [],
    },
    {
      name: "Stephen Colbert",
      image: "stephen-colbert.jpg",
      alternatives: [],
    },
    {
      name: "John Oliver",
      image: "john-oliver.jpg",
      alternatives: [],
    },
    {
      name: "Trevor Noah",
      image: "trevor-noah.jpg",
      alternatives: [],
    },
    {
      name: "Seth Meyers",
      image: "seth-meyers.jpg",
      alternatives: [],
    },
    {
      name: "Jay Leno",
      image: "jay-leno.jpg",
      alternatives: [],
    },
    {
      name: "Steve Martin",
      image: "steve-martin.jpg",
      alternatives: [],
    },
    {
      name: "Tina Fey",
      image: "tina-fey.jpg",
      alternatives: [],
    },
    {
      name: "Amy Poehler",
      image: "amy-poehler.jpg",
      alternatives: [],
    },
    {
      name: "John Mulaney",
      image: "john-mulaney.jpg",
      alternatives: [],
    },
    {
      name: "Bo Burnham",
      image: "bo-burnham.jpg",
      alternatives: [],
    },
    {
      name: "Jim Gaffigan",
      image: "jim-gaffigan.jpg",
      alternatives: [],
    },
    {
      name: "Patton Oswalt",
      image: "patton-oswalt.jpg",
      alternatives: [],
    },
    {
      name: "Bill Hader",
      image: "bill-hader.jpg",
      alternatives: [],
    },
    {
      name: "Jordan Peele",
      image: "jordan-peele.jpg",
      alternatives: [],
    },
    {
      name: "Keegan Michael Key",
      image: "keegan-michael-key.jpg",
      alternatives: [],
    },
    {
      name: "Kenan Thompson",
      image: "kenan-thompson.jpg",
      alternatives: [],
    },
    {
      name: "Kristen Wiig",
      image: "kristen-wiig.jpg",
      alternatives: [],
    },
    {
      name: "Melissa Mccarthy",
      image: "melissa-mccarthy.jpg",
      alternatives: [],
    },
    {
      name: "Kate Mckinnon",
      image: "kate-mckinnon.jpg",
      alternatives: [],
    },
    {
      name: "Ali Wong",
      image: "ali-wong.jpg",
      alternatives: [],
    },
    {
      name: "Iliza Shlesinger",
      image: "iliza-shlesinger.jpg",
      alternatives: [],
    },
    {
      name: "Gabriel Iglesias",
      image: "gabriel-iglesias.jpg",
      alternatives: [],
    },
    {
      name: "Hasan Minhaj",
      image: "hasan-minhaj.jpg",
      alternatives: [],
    },
    {
      name: "Nate Bargatze",
      image: "nate-bargatze.jpg",
      alternatives: [],
    },
    {
      name: "Taylor Tomlinson",
      image: "taylor-tomlinson.jpg",
      alternatives: [],
    },
    {
      name: "Nicole Byer",
      image: "nicole-byer.jpg",
      alternatives: [],
    },
    {
      name: "Bowen Yang",
      image: "bowen-yang.jpg",
      alternatives: [],
    },
    {
      name: "Fortune Feimster",
      image: "fortune-feimster.jpg",
      alternatives: [],
    },
    {
      name: "Fred Armisen",
      image: "fred-armisen.jpg",
      alternatives: [],
    },
    {
      name: "Martin Short",
      image: "martin-short.jpg",
      alternatives: [],
    },
    {
      name: "Mike Birbiglia",
      image: "mike-birbiglia.jpg",
      alternatives: [],
    },
    {
      name: "Marc Maron",
      image: "marc-maron.jpg",
      alternatives: [],
    },
    {
      name: "Brian Regan",
      image: "brian-regan.jpg",
      alternatives: [],
    },
    {
      name: "Demetri Martin",
      image: "demetri-martin.jpg",
      alternatives: [],
    },
    {
      name: "Russell Peters",
      image: "russell-peters.jpg",
      alternatives: [],
    },
    {
      name: "Ronny Chieng",
      image: "ronny-chieng.jpg",
      alternatives: [],
    },
    {
      name: "Phoebe Robinson",
      image: "phoebe-robinson.jpg",
      alternatives: [],
    },
    {
      name: "Katherine Ryan",
      image: "katherine-ryan.jpg",
      alternatives: [],
    },
    {
      name: "Maria Bamford",
      image: "maria-bamford.jpg",
      alternatives: [],
    },
    {
      name: "Wanda Sykes",
      image: "wanda-sykes.jpg",
      alternatives: [],
    },
    {
      name: "Brian Posehn",
      image: "brian-posehn.jpg",
      alternatives: [],
    },
    {
      name: "Tig Notaro",
      image: "tig-notaro.jpg",
      alternatives: [],
    },
    {
      name: "Reggie Watts",
      image: "reggie-watts.jpg",
      alternatives: [],
    },
  ],
};

const FairFoodsCategory: CategoryMetadata = {
  name: "Fair foods",
  folder: "fair-foods",
  examples: [
    {
      name: "Corn Dog",
      image: "corn-dog.jpg",
      alternatives: [],
    },
    {
      name: "Funnel Cake",
      image: "funnel-cake.jpg",
      alternatives: [],
    },
    {
      name: "Cotton Candy",
      image: "cotton-candy.jpg",
      alternatives: [],
    },
    {
      name: "Caramel Apples",
      image: "caramel-apples.jpg",
      alternatives: [],
    },
    {
      name: "Elephant Ear",
      image: "elephant-ear.jpg",
      alternatives: [],
    },
    {
      name: "Fried Oreos",
      image: "fried-oreos.jpg",
      alternatives: [],
    },
    {
      name: "Kettle Corn",
      image: "kettle-corn.jpg",
      alternatives: [],
    },
    {
      name: "Fried Pickles",
      image: "fried-pickles.jpg",
      alternatives: [],
    },
    {
      name: "Popcorn",
      image: "popcorn.jpg",
      alternatives: [],
    },
    {
      name: "Fried Cheese Curds",
      image: "fried-cheese-curds.jpg",
      alternatives: [],
    },
    {
      name: "Soft Serve Ice Cream",
      image: "soft-serve-ice-cream.jpg",
      alternatives: [],
    },
    {
      name: "Fried Twinkies",
      image: "fried-twinkies.jpg",
      alternatives: [],
    },
    {
      name: "Snow Cone",
      image: "snow-cone.jpg",
      alternatives: [],
    },
    {
      name: "Fried Snickers",
      image: "fried-snickers.jpg",
      alternatives: [],
    },
    {
      name: "Lemonade Shake Up",
      image: "lemonade-shake-up.jpg",
      alternatives: [],
    },
    {
      name: "Giant Pretzel",
      image: "giant-pretzel.jpg",
      alternatives: [],
    },
    {
      name: "Mozzarella Sticks",
      image: "mozzarella-sticks.jpg",
      alternatives: [],
    },
    {
      name: "Pretzel Bites",
      image: "pretzel-bites.jpg",
      alternatives: [],
    },
    {
      name: "Curly Fries",
      image: "curly-fries.jpg",
      alternatives: [],
    },
    {
      name: "Buffalo Wings",
      image: "buffalo-wings.jpg",
      alternatives: [],
    },
    {
      name: "Italian Sausage Sandwich",
      image: "italian-sausage-sandwich.jpg",
      alternatives: [],
    },
    {
      name: "Gyro",
      image: "gyro.jpg",
      alternatives: [],
    },
    {
      name: "Turkey Leg",
      image: "turkey-leg.jpg",
      alternatives: [],
    },
    {
      name: "Loaded Nachos",
      image: "loaded-nachos.jpg",
      alternatives: [],
    },
    {
      name: "Mini Donuts",
      image: "mini-donuts.jpg",
      alternatives: [],
    },
    {
      name: "Waffle Stick",
      image: "waffle-stick.jpg",
      alternatives: [],
    },
    {
      name: "Walking Taco",
      image: "walking-taco.jpg",
      alternatives: [],
    },
    {
      name: "Churros",
      image: "churros.jpg",
      alternatives: [],
    },
    {
      name: "Corn On The Cob",
      image: "corn-on-the-cob.jpg",
      alternatives: [],
    },
    {
      name: "Fried Ice Cream",
      image: "fried-ice-cream.jpg",
      alternatives: [],
    },
    {
      name: "Baked Potato",
      image: "baked-potato.jpg",
      alternatives: [],
    },
    {
      name: "Blooming Onion",
      image: "blooming-onion.jpg",
      alternatives: [],
    },
    {
      name: "Pickle On A Stick",
      image: "pickle-on-a-stick.jpg",
      alternatives: [],
    },
    {
      name: "Fried Mushrooms",
      image: "fried-mushrooms.jpg",
      alternatives: [],
    },
    {
      name: "Sausage On A Stick",
      image: "sausage-on-a-stick.jpg",
      alternatives: [],
    },
    {
      name: "Fried Green Tomatoes",
      image: "fried-green-tomatoes.jpg",
      alternatives: [],
    },
    {
      name: "Smoked Brisket Sandwich",
      image: "smoked-brisket-sandwich.jpg",
      alternatives: [],
    },
    {
      name: "Fried Jalapeño Slices",
      image: "fried-jalapeño-slices.jpg",
      alternatives: [],
    },
    {
      name: "Fried Mac And Cheese",
      image: "fried-mac-and-cheese.jpg",
      alternatives: [],
    },
    {
      name: "Fried Pbj",
      image: "fried-pbj.jpg",
      alternatives: [],
    },
    {
      name: "Fried Coconut Shrimp",
      image: "fried-coconut-shrimp.jpg",
      alternatives: [],
    },
    {
      name: "Fried Banana",
      image: "fried-banana.jpg",
      alternatives: [],
    },
    {
      name: "Deep Fried Pie",
      image: "deep-fried-pie.jpg",
      alternatives: [],
    },
    {
      name: "Deep Fried Brownie",
      image: "deep-fried-brownie.jpg",
      alternatives: [],
    },
    {
      name: "Fried Avocado",
      image: "fried-avocado.jpg",
      alternatives: [],
    },
    {
      name: "Fried Cookie Dough",
      image: "fried-cookie-dough.jpg",
      alternatives: [],
    },
    {
      name: "Chocolate Dipped Bacon",
      image: "chocolate-dipped-bacon.jpg",
      alternatives: [],
    },
  ],
};

const FamousPeopleWhoDiedBeforeTurning30Category: CategoryMetadata = {
  name: "Famous people who died before turning 30",
  folder: "famous-people-under-30",
  examples: [
    {
      name: "Kurt Cobain",
      image: "kurt-cobain.jpg",
      alternatives: [],
    },
    {
      name: "Tupac Shakur",
      image: "tupac-shakur.jpg",
      alternatives: [],
    },
    {
      name: "James Dean",
      image: "james-dean.jpg",
      alternatives: [],
    },
    {
      name: "Jimi Hendrix",
      image: "jimi-hendrix.jpg",
      alternatives: [],
    },
    {
      name: "Janis Joplin",
      image: "janis-joplin.jpg",
      alternatives: [],
    },
    {
      name: "Jim Morrison",
      image: "jim-morrison.jpg",
      alternatives: [],
    },
    {
      name: "The Notorious Big",
      image: "the-notorious-big.jpg",
      alternatives: [],
    },
    {
      name: "Aaliyah",
      image: "aaliyah.jpg",
      alternatives: [],
    },
    {
      name: "Amy Winehouse",
      image: "amy-winehouse.jpg",
      alternatives: [],
    },
    {
      name: "Avicii",
      image: "avicii.jpg",
      alternatives: [],
    },
    {
      name: "Juice Wrld",
      image: "juice-wrld.jpg",
      alternatives: [],
    },
    {
      name: "Lil Peep",
      image: "lil-peep.jpg",
      alternatives: [],
    },
    {
      name: "Xxxtentacion",
      image: "xxxtentacion.jpg",
      alternatives: [],
    },
    {
      name: "River Phoenix",
      image: "river-phoenix.jpg",
      alternatives: [],
    },
    {
      name: "Brandon Lee",
      image: "brandon-lee.jpg",
      alternatives: [],
    },
    {
      name: "Anne Frank",
      image: "anne-frank.jpg",
      alternatives: [],
    },
    {
      name: "Joan Of Arc",
      image: "joan-of-arc.jpg",
      alternatives: [],
    },
    {
      name: "Tutankhamun",
      image: "tutankhamun.jpg",
      alternatives: [],
    },
    {
      name: "Buddy Holly",
      image: "buddy-holly.jpg",
      alternatives: [],
    },
    {
      name: "Ritchie Valens",
      image: "ritchie-valens.jpg",
      alternatives: [],
    },
    {
      name: "Otis Redding",
      image: "otis-redding.jpg",
      alternatives: [],
    },
    {
      name: "Hank Williams",
      image: "hank-williams.jpg",
      alternatives: [],
    },
    {
      name: "Sid Vicious",
      image: "sid-vicious.jpg",
      alternatives: [],
    },
    {
      name: "Brian Jones",
      image: "brian-jones.jpg",
      alternatives: [],
    },
    {
      name: "Stuart Sutcliffe",
      image: "stuart-sutcliffe.jpg",
      alternatives: [],
    },
    {
      name: "Robert Johnson",
      image: "robert-johnson.jpg",
      alternatives: [],
    },
    {
      name: "Anton Yelchin",
      image: "anton-yelchin.jpg",
      alternatives: [],
    },
    {
      name: "Christina Grimmie",
      image: "christina-grimmie.jpg",
      alternatives: [],
    },
    {
      name: "Gia Carangi",
      image: "gia-carangi.jpg",
      alternatives: [],
    },
    {
      name: "Jean Harlow",
      image: "jean-harlow.jpg",
      alternatives: [],
    },
    {
      name: "Jonathan Brandis",
      image: "jonathan-brandis.jpg",
      alternatives: [],
    },
    {
      name: "Heather Orourke",
      image: "heather-orourke.jpg",
      alternatives: [],
    },
    {
      name: "Bobby Fuller",
      image: "bobby-fuller.jpg",
      alternatives: [],
    },
    {
      name: "Nick Drake",
      image: "nick-drake.jpg",
      alternatives: [],
    },
    {
      name: "Peaches Geldof",
      image: "peaches-geldof.jpg",
      alternatives: [],
    },
    {
      name: "Leslie Harvey",
      image: "leslie-harvey.jpg",
      alternatives: [],
    },
    {
      name: "Lil Snupe",
      image: "lil-snupe.jpg",
      alternatives: [],
    },
    {
      name: "Pocahontas",
      image: "pocahontas.jpg",
      alternatives: [],
    },
    {
      name: "John Keats",
      image: "john-keats.jpg",
      alternatives: [],
    },
    {
      name: "Percy Bysshe Shelley",
      image: "percy-bysshe-shelley.jpg",
      alternatives: [],
    },
    {
      name: "Stephen Foster",
      image: "stephen-foster.jpg",
      alternatives: [],
    },
    {
      name: "Henry Moseley",
      image: "henry-moseley.jpg",
      alternatives: [],
    },
    {
      name: "Lady Jane Grey",
      image: "lady-jane-grey.jpg",
      alternatives: [],
    },
    {
      name: "Princess Charlotte Of Wales",
      image: "princess-charlotte-of-wales.jpg",
      alternatives: [],
    },
    {
      name: "David Rizzio",
      image: "david-rizzio.jpg",
      alternatives: [],
    },
    {
      name: "Edward Vi",
      image: "edward-vi.jpg",
      alternatives: [],
    },
    {
      name: "Évariste Galois",
      image: "Ã©variste-galois.jpg",
      alternatives: [],
    },
  ],
};

const FastFoodChainsCategory: CategoryMetadata = {
  name: "Fast food chains",
  folder: "fast-food-chains",
  examples: [
    {
      name: "Mcdonalds",
      image: "mcdonalds.jpg",
      alternatives: [],
    },
    {
      name: "Burger King",
      image: "burger-king.jpg",
      alternatives: [],
    },
    {
      name: "Taco Bell",
      image: "taco-bell.jpg",
      alternatives: [],
    },
    {
      name: "Kfc",
      image: "kfc.jpg",
      alternatives: [],
    },
    {
      name: "Subway",
      image: "subway.jpg",
      alternatives: [],
    },
    {
      name: "Pizza Hut",
      image: "pizza-hut.jpg",
      alternatives: [],
    },
    {
      name: "Dominos",
      image: "dominos.jpg",
      alternatives: [],
    },
    {
      name: "Wendys",
      image: "wendys.jpg",
      alternatives: [],
    },
    {
      name: "Chick Fil A",
      image: "chick-fil-a.jpg",
      alternatives: [],
    },
    {
      name: "Chipotle",
      image: "chipotle.jpg",
      alternatives: [],
    },
    {
      name: "Dairy Queen",
      image: "dairy-queen.jpg",
      alternatives: [],
    },
    {
      name: "Sonic",
      image: "sonic.jpg",
      alternatives: [],
    },
    {
      name: "Arbys",
      image: "arbys.jpg",
      alternatives: [],
    },
    {
      name: "Popeyes",
      image: "popeyes.jpg",
      alternatives: [],
    },
    {
      name: "Panda Express",
      image: "panda-express.jpg",
      alternatives: [],
    },
    {
      name: "Papa Johns",
      image: "papa-johns.jpg",
      alternatives: [],
    },
    {
      name: "Jimmy Johns",
      image: "jimmy-johns.jpg",
      alternatives: [],
    },
    {
      name: "Jersey Mikes",
      image: "jersey-mikes.jpg",
      alternatives: [],
    },
    {
      name: "Wingstop",
      image: "wingstop.jpg",
      alternatives: [],
    },
    {
      name: "Shake Shack",
      image: "shake-shack.jpg",
      alternatives: [],
    },
    {
      name: "In N Out",
      image: "in-n-out.jpg",
      alternatives: [],
    },
    {
      name: "White Castle",
      image: "white-castle.jpg",
      alternatives: [],
    },
    {
      name: "Jack In The Box",
      image: "jack-in-the-box.jpg",
      alternatives: [],
    },
    {
      name: "Hardees",
      image: "hardees.jpg",
      alternatives: [],
    },
    {
      name: "Red Robin",
      image: "red-robin.jpg",
      alternatives: [],
    },
    {
      name: "Smashburger",
      image: "smashburger.jpg",
      alternatives: [],
    },
    {
      name: "Potbelly",
      image: "potbelly.jpg",
      alternatives: [],
    },
    {
      name: "Cava",
      image: "cava.jpg",
      alternatives: [],
    },
    {
      name: "Blaze Pizza",
      image: "blaze-pizza.jpg",
      alternatives: [],
    },
    {
      name: "Culvers",
      image: "culvers.jpg",
      alternatives: [],
    },
    {
      name: "El Pollo Loco",
      image: "el-pollo-loco.jpg",
      alternatives: [],
    },
    {
      name: "Boston Market",
      image: "boston-market.jpg",
      alternatives: [],
    },
    {
      name: "Noodles Company",
      image: "noodles-company.jpg",
      alternatives: [],
    },
    {
      name: "Einstein Bros Bagels",
      image: "einstein-bros-bagels.jpg",
      alternatives: [],
    },
    {
      name: "Bojangles",
      image: "bojangles.jpg",
      alternatives: [],
    },
    {
      name: "Whataburger",
      image: "whataburger.jpg",
      alternatives: [],
    },
    {
      name: "Torchys Tacos",
      image: "torchys-tacos.jpg",
      alternatives: [],
    },
  ],
};

const FridgeCategory: CategoryMetadata = {
  name: "Fridge",
  folder: "fridge",
  examples: [
    {
      name: "Milk",
      image: "milk.jpg",
      alternatives: [],
    },
    {
      name: "Eggs",
      image: "eggs.jpg",
      alternatives: [],
    },
    {
      name: "Cheddar Cheese",
      image: "cheddar-cheese.jpg",
      alternatives: [],
    },
    {
      name: "Mozzarella",
      image: "mozzarella.jpg",
      alternatives: [],
    },
    {
      name: "Cream Cheese",
      image: "cream-cheese.jpg",
      alternatives: [],
    },
    {
      name: "Stick Of Butter",
      image: "stick-of-butter.jpg",
      alternatives: [],
    },
    {
      name: "Yogurt",
      image: "yogurt.jpg",
      alternatives: [],
    },
    {
      name: "Orange Juice",
      image: "orange-juice.jpg",
      alternatives: [],
    },
    {
      name: "Apple Juice",
      image: "apple-juice.jpg",
      alternatives: [],
    },
    {
      name: "Soda",
      image: "soda.jpg",
      alternatives: [],
    },
    {
      name: "Beer",
      image: "beer.jpg",
      alternatives: [],
    },
    {
      name: "White Wine",
      image: "white-wine.jpg",
      alternatives: [],
    },
    {
      name: "Bottled Water",
      image: "bottled-water.jpg",
      alternatives: [],
    },
    {
      name: "Ketchup",
      image: "ketchup.jpg",
      alternatives: [],
    },
    {
      name: "Mustard",
      image: "mustard.jpg",
      alternatives: [],
    },
    {
      name: "Bottle Of Mayonnaise",
      image: "bottle-of-mayonnaise.jpg",
      alternatives: [],
    },
    {
      name: "Hot Sauce",
      image: "hot-sauce.jpg",
      alternatives: [],
    },
    {
      name: "Salsa",
      image: "salsa.jpg",
      alternatives: [],
    },
    {
      name: "Guacamole",
      image: "guacamole.jpg",
      alternatives: [],
    },
    {
      name: "Hummus",
      image: "hummus.jpg",
      alternatives: [],
    },
    {
      name: "Salad Dressing",
      image: "salad-dressing.jpg",
      alternatives: [],
    },
    {
      name: "Sour Cream",
      image: "sour-cream.jpg",
      alternatives: [],
    },
    {
      name: "Pickles",
      image: "pickles.jpg",
      alternatives: [],
    },
    {
      name: "Bacon",
      image: "bacon.jpg",
      alternatives: [],
    },
    {
      name: "Ham",
      image: "ham.jpg",
      alternatives: [],
    },
    {
      name: "Turkey Slices",
      image: "turkey-slices.jpg",
      alternatives: [],
    },
    {
      name: "Lettuce",
      image: "lettuce.jpg",
      alternatives: [],
    },
    {
      name: "Spinach",
      image: "spinach.jpg",
      alternatives: [],
    },
    {
      name: "Carrots",
      image: "carrots.jpg",
      alternatives: [],
    },
    {
      name: "Celery",
      image: "celery.jpg",
      alternatives: [],
    },
    {
      name: "Broccoli",
      image: "broccoli.jpg",
      alternatives: [],
    },
    {
      name: "Grapes",
      image: "grapes.jpg",
      alternatives: [],
    },
    {
      name: "Strawberries",
      image: "strawberries.jpg",
      alternatives: [],
    },
    {
      name: "Blueberries",
      image: "blueberries.jpg",
      alternatives: [],
    },
    {
      name: "Applesauce Cup",
      image: "applesauce-cup.jpg",
      alternatives: [],
    },
    {
      name: "Fruit Cup",
      image: "fruit-cup.jpg",
      alternatives: [],
    },
    {
      name: "Tortillas",
      image: "tortillas.jpg",
      alternatives: [],
    },
    {
      name: "Waffles",
      image: "waffles.jpg",
      alternatives: [],
    },
    {
      name: "Hash Browns",
      image: "hash-browns.jpg",
      alternatives: [],
    },
    {
      name: "Marinara Sauce",
      image: "marinara-sauce.jpg",
      alternatives: [],
    },
    {
      name: "Pesto",
      image: "pesto.jpg",
      alternatives: [],
    },
    {
      name: "Iced Tea",
      image: "iced-tea.jpg",
      alternatives: [],
    },
    {
      name: "Cold Brew Coffee",
      image: "cold-brew-coffee.jpg",
      alternatives: [],
    },
    {
      name: "Protein Shake",
      image: "protein-shake.jpg",
      alternatives: [],
    },
    {
      name: "Brita",
      image: "brita.jpg",
      alternatives: [],
    },
    {
      name: "Fresh Herbs",
      image: "fresh-herbs.jpg",
      alternatives: [],
    },
    {
      name: "Miso Paste",
      image: "miso-paste.jpg",
      alternatives: [],
    },
    {
      name: "Tofu",
      image: "tofu.jpg",
      alternatives: [],
    },
    {
      name: "Butter Chicken Sauce",
      image: "butter-chicken-sauce.jpg",
      alternatives: [],
    },
  ],
};

const ValorantCategory: CategoryMetadata = {
  name: "Valorant",
  folder: "valorant",
  examples: [
    {
      name: "Brimstone",
      image: "brimstone.jpg",
      alternatives: [],
    },
    {
      name: "Phantom",
      image: "phantom.jpg",
      alternatives: [],
    },
    {
      name: "Shorty",
      image: "shorty.jpg",
      alternatives: [],
    },
    {
      name: "Gekko",
      image: "gekko.jpg",
      alternatives: [],
    },
    {
      name: "Sunset",
      image: "sunset.jpg",
      alternatives: [],
    },
    {
      name: "Miks",
      image: "miks.jpg",
      alternatives: [],
    },
    {
      name: "Lotus",
      image: "lotus.jpg",
      alternatives: [],
    },
    {
      name: "Skye",
      image: "skye.jpg",
      alternatives: [],
    },
    {
      name: "Icebox",
      image: "icebox.jpg",
      alternatives: [],
    },
    {
      name: "KAY/O",
      image: "kayo.jpg",
      alternatives: [],
    },
    {
      name: "Neon",
      image: "neon.jpg",
      alternatives: [],
    },
    {
      name: "Cypher",
      image: "cypher.jpg",
      alternatives: [],
    },
    {
      name: "Ascent",
      image: "ascent.jpg",
      alternatives: [],
    },
    {
      name: "Bucky",
      image: "bucky.jpg",
      alternatives: [],
    },
    {
      name: "Ares",
      image: "ares.jpg",
      alternatives: [],
    },
    {
      name: "Stinger",
      image: "stinger.jpg",
      alternatives: [],
    },
    {
      name: "Marshal",
      image: "marshal.jpg",
      alternatives: [],
    },
    {
      name: "Guardian",
      image: "guardian.jpg",
      alternatives: [],
    },
    {
      name: "Killjoy",
      image: "killjoy.jpg",
      alternatives: ["KJ"],
    },
    {
      name: "Abyss",
      image: "abyss.jpg",
      alternatives: [],
    },
    {
      name: "Omen",
      image: "omen.jpg",
      alternatives: [],
    },
    {
      name: "Haven",
      image: "haven.jpg",
      alternatives: [],
    },
    {
      name: "Viper",
      image: "viper.jpg",
      alternatives: [],
    },
    {
      name: "Sova",
      image: "sova.jpg",
      alternatives: [],
    },
    {
      name: "Bind",
      image: "bind.jpg",
      alternatives: [],
    },
    {
      name: "Vandal",
      image: "vandal.jpg",
      alternatives: [],
    },
    {
      name: "Bulldog",
      image: "bulldog.jpg",
      alternatives: [],
    },
    {
      name: "Waylay",
      image: "waylay.jpg",
      alternatives: [],
    },
    {
      name: "Bandit",
      image: "bandit.jpg",
      alternatives: [],
    },
    {
      name: "Judge",
      image: "judge.jpg",
      alternatives: [],
    },
    {
      name: "Reyna",
      image: "reyna.jpg",
      alternatives: [],
    },
    {
      name: "Veto",
      image: "veto.jpg",
      alternatives: [],
    },
    {
      name: "Odin",
      image: "odin.jpg",
      alternatives: [],
    },
    {
      name: "Split",
      image: "split.jpg",
      alternatives: [],
    },
    {
      name: "Breach",
      image: "breach.jpg",
      alternatives: [],
    },
    {
      name: "Frenzy",
      image: "frenzy.jpg",
      alternatives: [],
    },
    {
      name: "Fracture",
      image: "fracture.jpg",
      alternatives: [],
    },
    {
      name: "Sage",
      image: "sage.jpg",
      alternatives: [],
    },
    {
      name: "Vyse",
      image: "vyse.jpg",
      alternatives: [],
    },
    {
      name: "Pearl",
      image: "pearl.jpg",
      alternatives: [],
    },
    {
      name: "Outlaw",
      image: "outlaw.jpg",
      alternatives: [],
    },
    {
      name: "Corrode",
      image: "corrode.jpg",
      alternatives: [],
    },
    {
      name: "Raze",
      image: "raze.jpg",
      alternatives: [],
    },
    {
      name: "Iso",
      image: "iso.jpg",
      alternatives: [],
    },
    {
      name: "Operator",
      image: "operator.jpg",
      alternatives: [],
    },
    {
      name: "Yoru",
      image: "yoru.jpg",
      alternatives: [],
    },
    {
      name: "Chamber",
      image: "chamber.jpg",
      alternatives: [],
    },
    {
      name: "Tejo",
      image: "tejo.jpg",
      alternatives: [],
    },
    {
      name: "Astra",
      image: "astra.jpg",
      alternatives: [],
    },
    {
      name: "Melee",
      image: "melee.jpg",
      alternatives: [],
    },
    {
      name: "Spectre",
      image: "spectre.jpg",
      alternatives: [],
    },
    {
      name: "Ghost",
      image: "ghost.jpg",
      alternatives: [],
    },
    {
      name: "Clove",
      image: "clove.jpg",
      alternatives: [],
    },
    {
      name: "Fade",
      image: "fade.jpg",
      alternatives: [],
    },
    {
      name: "Breeze",
      image: "breeze.jpg",
      alternatives: [],
    },
    {
      name: "Jett",
      image: "jett.jpg",
      alternatives: [],
    },
    {
      name: "Harbor",
      image: "harbor.jpg",
      alternatives: [],
    },
    {
      name: "Phoenix",
      image: "phoenix.jpg",
      alternatives: [],
    },
    {
      name: "Sheriff",
      image: "sheriff.jpg",
      alternatives: [],
    },
    {
      name: "Summit",
      image: "summit.jpg",
      alternatives: [],
    },
    {
      name: "Classic",
      image: "classic.jpg",
      alternatives: [],
    },
    {
      name: "Deadlock",
      image: "deadlock.jpg",
      alternatives: [],
    },
  ],
};

const GarageCategory: CategoryMetadata = {
  name: "Garage",
  folder: "garage",
  examples: [
    {
      name: "Hammer",
      image: "hammer.jpg",
      alternatives: [],
    },
    {
      name: "Screwdriver",
      image: "screwdriver.jpg",
      alternatives: [],
    },
    {
      name: "Power Drill",
      image: "power-drill.jpg",
      alternatives: [],
    },
    {
      name: "Cordless Drill",
      image: "cordless-drill.jpg",
      alternatives: [],
    },
    {
      name: "Wrench",
      image: "wrench.jpg",
      alternatives: [],
    },
    {
      name: "Saw",
      image: "saw.jpg",
      alternatives: [],
    },
    {
      name: "Nail",
      image: "nail.jpg",
      alternatives: [],
    },
    {
      name: "Screws",
      image: "screws.jpg",
      alternatives: [],
    },
    {
      name: "Toolbox",
      image: "toolbox.jpg",
      alternatives: [],
    },
    {
      name: "Extension Cord",
      image: "extension-cord.jpg",
      alternatives: [],
    },
    {
      name: "Work Gloves",
      image: "work-gloves.jpg",
      alternatives: [],
    },
    {
      name: "Workbench",
      image: "workbench.jpg",
      alternatives: [],
    },
    {
      name: "Socket Set",
      image: "socket-set.jpg",
      alternatives: [],
    },
    {
      name: "Drill Bits",
      image: "drill-bits.jpg",
      alternatives: [],
    },
    {
      name: "Paintbrush",
      image: "paintbrush.jpg",
      alternatives: [],
    },
    {
      name: "Paint Roller",
      image: "paint-roller.jpg",
      alternatives: [],
    },
    {
      name: "Paint Can",
      image: "paint-can.jpg",
      alternatives: [],
    },
    {
      name: "Shovel",
      image: "shovel.jpg",
      alternatives: [],
    },
    {
      name: "Rake",
      image: "rake.jpg",
      alternatives: [],
    },
    {
      name: "Lawn Mower",
      image: "lawn-mower.jpg",
      alternatives: [],
    },
    {
      name: "Garden Hose",
      image: "garden-hose.jpg",
      alternatives: [],
    },
    {
      name: "Bicycle",
      image: "bicycle.jpg",
      alternatives: [],
    },
    {
      name: "Bike Helmet",
      image: "bike-helmet.jpg",
      alternatives: [],
    },
    {
      name: "Cooler",
      image: "cooler.jpg",
      alternatives: [],
    },
    {
      name: "Folding Chair",
      image: "folding-chair.jpg",
      alternatives: [],
    },
    {
      name: "Luggage",
      image: "luggage.jpg",
      alternatives: [],
    },
    {
      name: "Roller Skates",
      image: "roller-skates.jpg",
      alternatives: [],
    },
    {
      name: "Sports Equipment",
      image: "sports-equipment.jpg",
      alternatives: [],
    },
    {
      name: "Step Ladder",
      image: "step-ladder.jpg",
      alternatives: [],
    },
    {
      name: "Tarp",
      image: "tarp.jpg",
      alternatives: [],
    },
    {
      name: "Air Pump",
      image: "air-pump.jpg",
      alternatives: [],
    },
    {
      name: "Jumper Cables",
      image: "jumper-cables.jpg",
      alternatives: [],
    },
    {
      name: "Motor Oil",
      image: "motor-oil.jpg",
      alternatives: [],
    },
    {
      name: "Antifreeze",
      image: "antifreeze.jpg",
      alternatives: [],
    },
    {
      name: "Car Jack",
      image: "car-jack.jpg",
      alternatives: [],
    },
    {
      name: "Spare Tire",
      image: "spare-tire.jpg",
      alternatives: [],
    },
    {
      name: "Wd 40",
      image: "wd-40.jpg",
      alternatives: [],
    },
    {
      name: "Home Depot Bucket",
      image: "home-depot-bucket.jpg",
      alternatives: [],
    },
    {
      name: "Ratchet Straps",
      image: "ratchet-straps.jpg",
      alternatives: [],
    },
    {
      name: "Leaf Blower",
      image: "leaf-blower.jpg",
      alternatives: [],
    },
    {
      name: "Weed Whacker",
      image: "weed-whacker.jpg",
      alternatives: [],
    },
    {
      name: "Snow Shovel",
      image: "snow-shovel.jpg",
      alternatives: [],
    },
    {
      name: "Camp Stove",
      image: "camp-stove.jpg",
      alternatives: [],
    },
    {
      name: "Chainsaw",
      image: "chainsaw.jpg",
      alternatives: [],
    },
    {
      name: "Hedge Trimmer",
      image: "hedge-trimmer.jpg",
      alternatives: [],
    },
    {
      name: "Shop Vac",
      image: "shop-vac.jpg",
      alternatives: [],
    },
  ],
};

const HolidaysCategory: CategoryMetadata = {
  name: "Holidays",
  folder: "holidays",
  examples: [
    {
      name: "Christmas",
      image: "christmas.jpg",
      alternatives: [],
    },
    {
      name: "Thanksgiving",
      image: "thanksgiving.jpg",
      alternatives: [],
    },
    {
      name: "Halloween",
      image: "halloween.jpg",
      alternatives: [],
    },
    {
      name: "New Years Eve",
      image: "new-years-eve.jpg",
      alternatives: [],
    },
    {
      name: "Independence Day",
      image: "independence-day.jpg",
      alternatives: [],
    },
    {
      name: "Easter",
      image: "easter.jpg",
      alternatives: [],
    },
    {
      name: "Valentines Day",
      image: "valentines-day.jpg",
      alternatives: [],
    },
    {
      name: "St Patricks Day",
      image: "st-patricks-day.jpg",
      alternatives: [],
    },
    {
      name: "Mothers Day",
      image: "mothers-day.jpg",
      alternatives: [],
    },
    {
      name: "Fathers Day",
      image: "fathers-day.jpg",
      alternatives: [],
    },
    {
      name: "Memorial Day",
      image: "memorial-day.jpg",
      alternatives: [],
    },
    {
      name: "Labor Day",
      image: "labor-day.jpg",
      alternatives: [],
    },
    {
      name: "Veterans Day",
      image: "veterans-day.jpg",
      alternatives: [],
    },
    {
      name: "Martin Luther King Jr Day",
      image: "martin-luther-king-jr-day.jpg",
      alternatives: [],
    },
    {
      name: "Hanukkah",
      image: "hanukkah.jpg",
      alternatives: [],
    },
    {
      name: "Ramadan",
      image: "ramadan.jpg",
      alternatives: [],
    },
    {
      name: "Diwali",
      image: "diwali.jpg",
      alternatives: [],
    },
    {
      name: "Lunar New Year",
      image: "lunar-new-year.jpg",
      alternatives: [],
    },
    {
      name: "Cinco De Mayo",
      image: "cinco-de-mayo.jpg",
      alternatives: [],
    },
    {
      name: "Mardi Gras",
      image: "mardi-gras.jpg",
      alternatives: [],
    },
    {
      name: "Pride Day",
      image: "pride-day.jpg",
      alternatives: [],
    },
    {
      name: "Groundhog Day",
      image: "groundhog-day.jpg",
      alternatives: [],
    },
    {
      name: "Earth Day",
      image: "earth-day.jpg",
      alternatives: [],
    },
    {
      name: "Day Of The Dead",
      image: "day-of-the-dead.jpg",
      alternatives: [],
    },
    {
      name: "Kwanzaa",
      image: "kwanzaa.jpg",
      alternatives: [],
    },
    {
      name: "Passover",
      image: "passover.jpg",
      alternatives: [],
    },
    {
      name: "Rosh Hashanah",
      image: "rosh-hashanah.jpg",
      alternatives: [],
    },
    {
      name: "Yom Kippur",
      image: "yom-kippur.jpg",
      alternatives: [],
    },
    {
      name: "Eid Al Fitr",
      image: "eid-al-fitr.jpg",
      alternatives: [],
    },
    {
      name: "Good Friday",
      image: "good-friday.jpg",
      alternatives: [],
    },
    {
      name: "Columbus Day Indigenous Peoples Day",
      image: "columbus-day-indigenous-peoples-day.jpg",
      alternatives: [],
    },
    {
      name: "Canada Day",
      image: "canada-day.jpg",
      alternatives: [],
    },
    {
      name: "Bastille Day",
      image: "bastille-day.jpg",
      alternatives: [],
    },
    {
      name: "Oktoberfest",
      image: "oktoberfest.jpg",
      alternatives: [],
    },
    {
      name: "Mid Autumn Festival",
      image: "mid-autumn-festival.jpg",
      alternatives: [],
    },
    {
      name: "Pi Day",
      image: "pi-day.jpg",
      alternatives: [],
    },
    {
      name: "Arbor Day",
      image: "arbor-day.jpg",
      alternatives: [],
    },
  ],
};

const MlbTeamsCategory: CategoryMetadata = {
  name: "MLB Teams",
  folder: "mlb-teams",
  examples: [
    {
      name: "New York Yankees",
      image: "new-york-yankees.jpg",
      alternatives: [],
    },
    {
      name: "Boston Red Sox",
      image: "boston-red-sox.jpg",
      alternatives: [],
    },
    {
      name: "Los Angeles Dodgers",
      image: "los-angeles-dodgers.jpg",
      alternatives: [],
    },
    {
      name: "Chicago Cubs",
      image: "chicago-cubs.jpg",
      alternatives: [],
    },
    {
      name: "San Francisco Giants",
      image: "san-francisco-giants.jpg",
      alternatives: [],
    },
    {
      name: "St Louis Cardinals",
      image: "st-louis-cardinals.png",
      alternatives: [],
    },
    {
      name: "Atlanta Braves",
      image: "atlanta-braves.png",
      alternatives: [],
    },
    {
      name: "Houston Astros",
      image: "houston-astros.png",
      alternatives: [],
    },
    {
      name: "New York Mets",
      image: "new-york-mets.png",
      alternatives: [],
    },
    {
      name: "Philadelphia Phillies",
      image: "philadelphia-phillies.jpg",
      alternatives: [],
    },
    {
      name: "Chicago White Sox",
      image: "chicago-white-sox.png",
      alternatives: [],
    },
    {
      name: "Detroit Tigers",
      image: "detroit-tigers.png",
      alternatives: [],
    },
    {
      name: "Cincinnati Reds",
      image: "cincinnati-reds.jpg",
      alternatives: [],
    },
    {
      name: "Cleveland Guardians",
      image: "cleveland-guardians.jpg",
      alternatives: [],
    },
    {
      name: "Minnesota Twins",
      image: "minnesota-twins.jpg",
      alternatives: [],
    },
    {
      name: "Kansas City Royals",
      image: "kansas-city-royals.png",
      alternatives: [],
    },
    {
      name: "Baltimore Orioles",
      image: "baltimore-orioles.png",
      alternatives: [],
    },
    {
      name: "Texas Rangers",
      image: "texas-rangers.png",
      alternatives: [],
    },
    {
      name: "Seattle Mariners",
      image: "seattle-mariners.jpg",
      alternatives: [],
    },
    {
      name: "Toronto Blue Jays",
      image: "toronto-blue-jays.jpg",
      alternatives: [],
    },
    {
      name: "Oakland Athletics",
      image: "oakland-athletics.png",
      alternatives: [],
    },
    {
      name: "Milwaukee Brewers",
      image: "milwaukee-brewers.png",
      alternatives: [],
    },
    {
      name: "San Diego Padres",
      image: "san-diego-padres.jpg",
      alternatives: [],
    },
    {
      name: "Colorado Rockies",
      image: "colorado-rockies.png",
      alternatives: [],
    },
    {
      name: "Arizona Diamondbacks",
      image: "arizona-diamondbacks.png",
      alternatives: [],
    },
    {
      name: "Tampa Bay Rays",
      image: "tampa-bay-rays.png",
      alternatives: [],
    },
    {
      name: "Miami Marlins",
      image: "miami-marlins.png",
      alternatives: [],
    },
    {
      name: "Los Angeles Angels",
      image: "los-angeles-angels.png",
      alternatives: [],
    },
    {
      name: "Pittsburgh Pirates",
      image: "pittsburgh-pirates.png",
      alternatives: [],
    },
    {
      name: "Washington Nationals",
      image: "washington-nationals.jpg",
      alternatives: [],
    },
    {
      name: "Brooklyn Dodgers",
      image: "brooklyn-dodgers.png",
      alternatives: [],
    },
    {
      name: "New York Giants",
      image: "new-york-giants.png",
      alternatives: [],
    },
    {
      name: "Montreal Expos",
      image: "montreal-expos.jpg",
      alternatives: [],
    },
    {
      name: "St Louis Browns",
      image: "st-louis-browns.png",
      alternatives: [],
    },
    {
      name: "Philadelphia Athletics",
      image: "philadelphia-athletics.png",
      alternatives: [],
    },
    {
      name: "Kansas City Athletics",
      image: "kansas-city-athletics.png",
      alternatives: [],
    },
    {
      name: "Milwaukee Braves",
      image: "milwaukee-braves.png",
      alternatives: [],
    },
    {
      name: "Boston Braves",
      image: "boston-braves.png",
      alternatives: [],
    },
    {
      name: "Cleveland Naps",
      image: "cleveland-naps.jpg",
      alternatives: [],
    },
    {
      name: "Seattle Pilots",
      image: "seattle-pilots.jpg",
      alternatives: [],
    },
    {
      name: "Pittsburgh Rebels",
      image: "pittsburgh-rebels.jpg",
      alternatives: [],
    },
    {
      name: "Washington Senators",
      image: "washington-senators.png",
      alternatives: [],
    },
  ],
};

const SportsCategory: CategoryMetadata = {
  name: "Sports",
  folder: "sports",
  examples: [
    {
      name: "Football",
      image: "football.jpg",
      alternatives: [],
    },
    {
      name: "Basketball",
      image: "basketball.jpg",
      alternatives: [],
    },
    {
      name: "Baseball",
      image: "baseball.jpg",
      alternatives: [],
    },
    {
      name: "Soccer",
      image: "soccer.jpg",
      alternatives: [],
    },
    {
      name: "Tennis",
      image: "tennis.jpg",
      alternatives: [],
    },
    {
      name: "Golf",
      image: "golf.jpg",
      alternatives: [],
    },
    {
      name: "Hockey",
      image: "hockey.jpg",
      alternatives: [],
    },
    {
      name: "Swimming",
      image: "swimming.jpg",
      alternatives: [],
    },
    {
      name: "Volleyball",
      image: "volleyball.jpg",
      alternatives: [],
    },
    {
      name: "Boxing",
      image: "boxing.jpg",
      alternatives: [],
    },
    {
      name: "Auto Racing",
      image: "auto-racing.jpg",
      alternatives: [],
    },
    {
      name: "Cycling",
      image: "cycling.jpg",
      alternatives: [],
    },
    {
      name: "Marathon",
      image: "marathon.jpg",
      alternatives: [],
    },
    {
      name: "Skiing",
      image: "skiing.jpg",
      alternatives: [],
    },
    {
      name: "Snowboarding",
      image: "snowboarding.jpg",
      alternatives: [],
    },
    {
      name: "Surfing",
      image: "surfing.jpg",
      alternatives: [],
    },
    {
      name: "Skateboarding",
      image: "skateboarding.jpg",
      alternatives: [],
    },
    {
      name: "Gymnastics",
      image: "gymnastics.jpg",
      alternatives: [],
    },
    {
      name: "Track And Field",
      image: "track-and-field.jpg",
      alternatives: [],
    },
    {
      name: "Softball",
      image: "softball.jpg",
      alternatives: [],
    },
    {
      name: "Bowling",
      image: "bowling.jpeg",
      alternatives: [],
    },
    {
      name: "Table Tennis",
      image: "table-tennis.jpg",
      alternatives: [],
    },
    {
      name: "Badminton",
      image: "badminton.jpg",
      alternatives: [],
    },
    {
      name: "Cricket",
      image: "cricket.jpg",
      alternatives: [],
    },
    {
      name: "Rugby",
      image: "rugby.jpg",
      alternatives: [],
    },
    {
      name: "Lacrosse",
      image: "lacrosse.jpg",
      alternatives: [],
    },
    {
      name: "Field Hockey",
      image: "field-hockey.jpg",
      alternatives: [],
    },
    {
      name: "Cheerleading",
      image: "cheerleading.jpg",
      alternatives: [],
    },
    {
      name: "Climbing",
      image: "climbing.jpg",
      alternatives: [],
    },
    {
      name: "Rowing",
      image: "rowing.jpg",
      alternatives: [],
    },
    {
      name: "Triathlon",
      image: "triathlon.jpg",
      alternatives: [],
    },
    {
      name: "Ultimate Frisbee",
      image: "ultimate-frisbee.jpg",
      alternatives: [],
    },
    {
      name: "Pickleball",
      image: "pickleball.jpg",
      alternatives: [],
    },
    {
      name: "Water Polo",
      image: "water-polo.jpg",
      alternatives: [],
    },
    {
      name: "Horse Racing",
      image: "horse-racing.jpg",
      alternatives: [],
    },
    {
      name: "Mma",
      image: "mma.jpg",
      alternatives: [],
    },
    {
      name: "Wrestling",
      image: "wrestling.jpg",
      alternatives: [],
    },
    {
      name: "Powerlifting",
      image: "powerlifting.jpg",
      alternatives: [],
    },
    {
      name: "Bodybuilding",
      image: "bodybuilding.jpg",
      alternatives: [],
    },
    {
      name: "Darts",
      image: "darts.jpg",
      alternatives: [],
    },
    {
      name: "Billiards",
      image: "billiards.jpg",
      alternatives: [],
    },
    {
      name: "Disc Golf",
      image: "disc-golf.jpg",
      alternatives: [],
    },
    {
      name: "Dodgeball",
      image: "dodgeball.jpg",
      alternatives: [],
    },
    {
      name: "Kickball",
      image: "kickball.jpg",
      alternatives: [],
    },
    {
      name: "Handball",
      image: "handball.jpg",
      alternatives: [],
    },
    {
      name: "Archery",
      image: "archery.jpg",
      alternatives: [],
    },
    {
      name: "Broomball",
      image: "broomball.jpg",
      alternatives: [],
    },
    {
      name: "Curling",
      image: "curling.jpg",
      alternatives: [],
    },
    {
      name: "Fencing",
      image: "fencing.jpg",
      alternatives: [],
    },
    {
      name: "Polo",
      image: "polo.jpg",
      alternatives: [],
    },
  ],
};

const PoolEquipmentCategory: CategoryMetadata = {
  name: "Pool Equipment",
  folder: "pool-equipment",
  examples: [
    {
      name: "No Diving Sign",
      image: "no-diving-sign.jpg",
      alternatives: ["No Diving"],
    },
    {
      name: "Pool Lift",
      image: "pool-lift.jpg",
      alternatives: ["ADA Pool Lift", "Pool Chair Lift"],
    },
    {
      name: "Pool Light",
      image: "pool-light.jpg",
      alternatives: [],
    },
    {
      name: "Depth Marker",
      image: "depth-marker.webp",
      alternatives: ["Depth Marking"],
    },
    {
      name: "Gate Latch",
      image: "gate-latch.jpg",
      alternatives: [],
    },
    {
      name: "Self-Closing Hinge",
      image: "self-closing-hinge.jpg",
      alternatives: ["Self Closing Hinge"],
    },
    {
      name: "Pool Gate",
      image: "pool-gate.jpg",
      alternatives: ["Safety Gate"],
    },
    {
      name: "AED",
      image: "AED.jpg",
      alternatives: ["Defibrillator", "Automated External Defibrillator"],
    },
    {
      name: "First Aid Kit",
      image: "first-aid-kit.jpg",
      alternatives: ["First-Aid Kit"],
    },
    {
      name: "Lifeguard",
      image: "lifeguard.jpg",
      alternatives: [],
    },
    {
      name: "Shepherd's Crook",
      image: "shepherds-crook.jpg",
      alternatives: ["Rescue Hook", "Pool Hook", "Shepherds Crook"],
    },
    {
      name: "Ring Buoy",
      image: "ring-buoy.jpg",
      alternatives: ["Life Ring", "Lifebuoy", "Life Preserver"],
    },
    {
      name: "Lifeguard Chair",
      image: "lifeguard-chair.jpg",
      alternatives: ["Lifeguard Stand"],
    },
    {
      name: "Pool Handrail",
      image: "pool-handrail.png",
      alternatives: ["Handrail"],
    },
    {
      name: "Pool Ladder",
      image: "pool-ladder.jpg",
      alternatives: ["Ladder"],
    },
    {
      name: "Telescopic Pole",
      image: "telescopic-pool.webp",
      alternatives: ["Telescoping Pole", "Pool Pole"],
    },
    {
      name: "Pool Net",
      image: "pool-net.jpg",
      alternatives: ["Skimmer Net", "Leaf Net", "Hand Skimmer"],
    },
    {
      name: "Pool Brush",
      image: "pool-brush.webp",
      alternatives: [],
    },
    {
      name: "Pool Vacuum",
      image: "pool-vacuum.jpg",
      alternatives: ["Vacuum"],
    },
    {
      name: "Vacuum Port",
      image: "vacuum-port.jpg",
      alternatives: [],
    },
    {
      name: "Return Jet",
      image: "return-jet.webp",
      alternatives: ["Return", "Jet", "Inlet"],
    },
    {
      name: "Main Drain",
      image: "main-drain.jpg",
      alternatives: [],
    },
    {
      name: "Main Drain Cover",
      image: "main-drain-cover.webp",
      alternatives: ["Drain Cover"],
    },
    {
      name: "Flow Meter",
      image: "flow-meter.jpg",
      alternatives: [],
    },
    {
      name: "Pool Thermometer",
      image: "pool-thermometer.webp",
      alternatives: ["Thermometer"],
    },
    {
      name: "pH Meter",
      image: "ph-meter.jpg",
      alternatives: ["PH Meter"],
    },
    {
      name: "Pool Test Strips",
      image: "pool-test-strips.webp",
      alternatives: ["Test Strips"],
    },
    {
      name: "Pool Test Kit",
      image: "pool-test-kit.jpg",
      alternatives: ["Test Kit", "Water Test Kit"],
    },
    {
      name: "Chlorine Tablets",
      image: "chlorine-tablets.jpg",
      alternatives: ["Chlorine Tabs", "Chlorine Pucks"],
    },
    {
      name: "Chlorinator",
      image: "chlorinator.jpg",
      alternatives: ["Chlorine Feeder"],
    },
    {
      name: "Pool Heater",
      image: "pool-heater.jpg",
      alternatives: ["Heater"],
    },
    {
      name: "Backwash",
      image: "backwash.jpg",
      alternatives: ["Backwash Valve"],
    },
    {
      name: "Pressure Gauge",
      image: "pressure-gauge.jpg",
      alternatives: [],
    },
    {
      name: "Filter Cartridge",
      image: "filter-cartridge.jpg",
      alternatives: ["Cartridge"],
    },
    {
      name: "Pool Filter",
      image: "pool-filter.jpg",
      alternatives: ["Filter"],
    },
    {
      name: "Pump Strainer Basket",
      image: "pump-strainer-basket.jpg",
      alternatives: ["Strainer Basket", "Pump Basket"],
    },
    {
      name: "Pool Pump",
      image: "pool-pump.jpg",
      alternatives: ["Pump"],
    },
    {
      name: "Pool Skimmer",
      image: "pool-skimmer.jpg",
      alternatives: ["Skimmer"],
    },
    {
      name: "Skimmer Basket",
      image: "skimmer-basket.jpg",
      alternatives: [],
    },
  ],
};

const VideoGamesCategory: CategoryMetadata = {
  name: "Video Games",
  folder: "video-games",
  examples: [
     {
      name: "Guitar Hero",
      image: "guitarhero.jpg",
      alternatives: [],
     },
     {
      name: "Lego Batman",
      image: "legobatman.jpg",
      alternatives: [],
     },
     {
      name: "Fortnite",
      image: "fortnite.jpg",
      alternatives: [],
     },
     {
      name: "Super Smash Bros",
      image: "supersmashbros.jpg",
      alternatives: [],
     },
     {
      name: "Call of Dutye",
      image: "callofduty.jpg",
      alternatives: [],
     },
     {
      name: "God of War",
      image: "GodofWar.png",
      alternatives: [],
     },
     {
      name: "Halo",
      image: "Halo.jpg",
      alternatives: [],
     },
     {
      name: "Mario 64",
      image: "Mario64.jpg",
      alternatives: ["Super Mario 64"],
     },
     {
      name: "Among Us",
      image: "amongus.jpg",
      alternatives: [],
     },
     {
      name: "Angry Birds",
      image: "angrybirds.jpg",
      alternatives: [],
     },
     {
      name: "Madden",
      image: "madden.jpg",
      alternatives: [],
     },
     {
      name: "Overwatch",
      image: "overwatch.jpg",
      alternatives: [],
     },
     {
      name: "Animal Crossing",
      image: "animalcrossing.jpg",
      alternatives: [],
     },
     {
      name: "Wii Sports",
      image: "wiisports.jpg",
      alternatives: [],
     },
     {
      name: "Skylanders",
      image: "skylanders.jpg",
      alternatives: [],
     },
     {
      name: "Lego Star Wars",
      image: "legostarwars.jpg",
      alternatives: [],
     },
     {
      name: "SSX Tricky",
      image: "ssxtricky.png",
      alternatives: [],
     },
     {
      name: "Mario Kart",
      image: "mariokart.jpg",
      alternatives: [],
     },
     {
      name: "Pac Man",
      image: "pacman.jpg",
      alternatives: [],
     },
     {
      name: "The Legend of Zelda",
      image: "legendofzelda.jpg",
      alternatives: ["Breath of the Wild"],
     },
     {
      name: "Tetris",
      image: "tetris.jpg",
      alternatives: [],
     },
     {
      name: "Pokemon Go",
      image: "pokemongo.png",
      alternatives: [],
     },
     {
      name: "Mario and Sonic at the Olympic Games",
      image: "mariosonicolympic.png",
      alternatives: [],
     },
     {
      name: "Star Wars The Force Unleashed",
      image: "starwarsforceunleashed.jpg",
      alternatives: [],
     },
     {
      name: "The Sims",
      image: "thesims.jpg",
      alternatives: [],
     },
     {
      name: "Rachet and Clank",
      image: "rachet&clank.jpg",
      alternatives: [],
     },
     {
      name: "Batman Arkham Asylum",
      image: "batmanarkhamasylum.jpg",
      alternatives: [],
     },
     {
      name: "Fallout",
      image: "fallout.jpg",
      alternatives: [],
     },
     {
      name: "Boomerang Fu",
      image: "boomerangfu.jpg",
      alternatives: [],
     },
     {
      name: "Star Wars Battlefront",
      image: "starwarsbattlefront.jpg",
      alternatives: [],
     },
     {
      name: "Assassin's Creed",
      image: "assassinscreed.jpg",
      alternatives: [],
     },
     {
      name: "Minecraft",
      image: "minecraft.jpg",
      alternatives: [],
     },
     {
      name: "Disney Extreme Skate Adventure",
      image: "disneyextremeskateadventure.png",
      alternatives: [],
     },
     {
      name: "Pong",
      image: "pong.png",
      alternatives: [],
     },
     {
      name: "Tomb Raider",
      image: "tombraider.jpg",
      alternatives: [],
     },
     {
      name: "Uncharted",
      image: "uncharted.jpg",
      alternatives: [],
     },
     {
      name: "Candy Crush",
      image: "candycrush.jpg",
      alternatives: [],
     },
     {
      name: "Kingdom Hearts",
      image: "kingdomhearts.png",
      alternatives: [],
     },
     {
      name: "Gang Beasts",
      image: "gangbeasts.jpg",
      alternatives: [],
     },
     {
      name: "Palworld",
      image: "palworld.jpg",
      alternatives: [],
     },
     {
      name: "Fall Guys",
      image: "fallguys.png",
      alternatives: [],
     },
     {
      name: "Horizon Zero Dawn",
      image: "horizonzerodawn.jpg",
      alternatives: [],
     },
  ],
};

const NflTeamsCategory: CategoryMetadata = {
  name: "NFL Teams",
  folder: "nfl-teams",
  examples: [
    { name: "Dallas Cowboys", image: "dallas-cowboys.png", alternatives: ["Cowboys"] },
    { name: "New England Patriots", image: "new-england-patriots.png", alternatives: ["Patriots"] },
    { name: "Pittsburgh Steelers", image: "pittsburgh-steelers.png", alternatives: ["Steelers"] },
    { name: "Kansas City Chiefs", image: "kansas-city-chiefs.png", alternatives: ["Chiefs"] },
    { name: "San Francisco 49ers", image: "san-francisco-49ers.png", alternatives: ["49ers", "Niners"] },
    { name: "Green Bay Packers", image: "green-bay-packers.png", alternatives: ["Packers"] },
    { name: "Miami Dolphins", image: "miami-dolphins.png", alternatives: ["Dolphins"] },
    { name: "Las Vegas Raiders", image: "las-vegas-raiders.png", alternatives: ["Raiders"] },
    { name: "Philadelphia Eagles", image: "philadelphia-eagles.png", alternatives: ["Eagles"] },
    { name: "New York Giants", image: "new-york-giants.png", alternatives: ["Giants"] },
    { name: "Buffalo Bills", image: "buffalo-bills.png", alternatives: ["Bills"] },
    { name: "Minnesota Vikings", image: "minnesota-vikings.png", alternatives: ["Vikings"] },
    { name: "Seattle Seahawks", image: "seattle-seahawks.png", alternatives: ["Seahawks"] },
    { name: "Los Angeles Rams", image: "los-angeles-rams.png", alternatives: ["Rams"] },
    { name: "Tampa Bay Buccaneers", image: "tampa-bay-buccaneers.png", alternatives: ["Buccaneers", "Bucs"] },
    { name: "Denver Broncos", image: "denver-broncos.png", alternatives: ["Broncos"] },
    { name: "Chicago Bears", image: "chicago-bears.png", alternatives: ["Bears"] },
    { name: "New Orleans Saints", image: "new-orleans-saints.png", alternatives: ["Saints"] },
    { name: "Detroit Lions", image: "detroit-lions.png", alternatives: ["Lions"] },
    { name: "Cincinnati Bengals", image: "cincinnati-bengals.png", alternatives: ["Bengals"] },
    { name: "Baltimore Ravens", image: "baltimore-ravens.png", alternatives: ["Ravens"] },
    { name: "Atlanta Falcons", image: "atlanta-falcons.png", alternatives: ["Falcons"] },
    { name: "Los Angeles Chargers", image: "los-angeles-chargers.png", alternatives: ["Chargers"] },
    { name: "New York Jets", image: "new-york-jets.png", alternatives: ["Jets"] },
    { name: "Carolina Panthers", image: "carolina-panthers.png", alternatives: ["Panthers"] },
    { name: "Houston Texans", image: "houston-texans.png", alternatives: ["Texans"] },
    { name: "Cleveland Browns", image: "cleveland-browns.png", alternatives: ["Browns"] },
    { name: "Arizona Cardinals", image: "arizona-cardinals.png", alternatives: ["Cardinals"] },
    { name: "Jacksonville Jaguars", image: "jacksonville-jaguars.png", alternatives: ["Jaguars"] },
    { name: "Indianapolis Colts", image: "indianapolis-colts.png", alternatives: ["Colts"] },
    { name: "Tennessee Titans", image: "tennessee-titans.png", alternatives: ["Titans"] },
    { name: "Washington Commanders", image: "washington-commanders.png", alternatives: ["Commanders"] },
  ],
};

const NbaTeamsCategory: CategoryMetadata = {
  name: "NBA Teams",
  folder: "nba-teams",
  examples: [
    { name: "Los Angeles Lakers", image: "los-angeles-lakers.png", alternatives: ["Lakers"] },
    { name: "Chicago Bulls", image: "chicago-bulls.png", alternatives: ["Bulls"] },
    { name: "Golden State Warriors", image: "golden-state-warriors.png", alternatives: ["Warriors", "Golden State"] },
    { name: "Boston Celtics", image: "boston-celtics.png", alternatives: ["Celtics"] },
    { name: "Toronto Raptors", image: "toronto-raptors.png", alternatives: ["Raptors"] },
    { name: "Miami Heat", image: "miami-heat.png", alternatives: ["Heat"] },
    { name: "New York Knicks", image: "new-york-knicks.png", alternatives: ["Knicks"] },
    { name: "Brooklyn Nets", image: "brooklyn-nets.png", alternatives: ["Nets"] },
    { name: "Dallas Mavericks", image: "dallas-mavericks.png", alternatives: ["Mavericks", "Mavs"] },
    { name: "Phoenix Suns", image: "phoenix-suns.png", alternatives: ["Suns"] },
    { name: "Milwaukee Bucks", image: "milwaukee-bucks.png", alternatives: ["Bucks"] },
    { name: "Philadelphia 76ers", image: "philadelphia-76ers.png", alternatives: ["76ers", "Sixers"] },
    { name: "Cleveland Cavaliers", image: "cleveland-cavaliers.png", alternatives: ["Cavaliers", "Cavs"] },
    { name: "Denver Nuggets", image: "denver-nuggets.png", alternatives: ["Nuggets"] },
    { name: "Houston Rockets", image: "houston-rockets.png", alternatives: ["Rockets"] },
    { name: "Detroit Pistons", image: "detroit-pistons.png", alternatives: ["Pistons"] },
    { name: "San Antonio Spurs", image: "san-antonio-spurs.png", alternatives: ["Spurs"] },
    { name: "Oklahoma City Thunder", image: "oklahoma-city-thunder.png", alternatives: ["Thunder", "OKC"] },
    { name: "Atlanta Hawks", image: "atlanta-hawks.png", alternatives: ["Hawks"] },
    { name: "Minnesota Timberwolves", image: "minnesota-timberwolves.png", alternatives: ["Timberwolves", "Wolves"] },
    { name: "Portland Trail Blazers", image: "portland-trail-blazers.png", alternatives: ["Trail Blazers", "Blazers"] },
    { name: "New Orleans Pelicans", image: "new-orleans-pelicans.png", alternatives: ["Pelicans"] },
    { name: "Charlotte Hornets", image: "charlotte-hornets.png", alternatives: ["Hornets"] },
    { name: "Sacramento Kings", image: "sacramento-kings.png", alternatives: ["Kings"] },
    { name: "Indiana Pacers", image: "indiana-pacers.png", alternatives: ["Pacers"] },
    { name: "Orlando Magic", image: "orlando-magic.png", alternatives: ["Magic"] },
    { name: "Utah Jazz", image: "utah-jazz.png", alternatives: ["Jazz"] },
    { name: "Washington Wizards", image: "washington-wizards.png", alternatives: ["Wizards"] },
    { name: "Memphis Grizzlies", image: "memphis-grizzlies.png", alternatives: ["Grizzlies"] },
    { name: "Los Angeles Clippers", image: "los-angeles-clippers.png", alternatives: ["Clippers"] },
  ],
};

const NhlTeamsCategory: CategoryMetadata = {
  name: "NHL Teams",
  folder: "nhl-teams",
  examples: [
    { name: "Montreal Canadiens", image: "montreal-canadiens.png", alternatives: ["Canadiens", "Habs"] },
    { name: "Toronto Maple Leafs", image: "toronto-maple-leafs.png", alternatives: ["Maple Leafs", "Leafs"] },
    { name: "Boston Bruins", image: "boston-bruins.png", alternatives: ["Bruins"] },
    { name: "Chicago Blackhawks", image: "chicago-blackhawks.png", alternatives: ["Blackhawks"] },
    { name: "Detroit Red Wings", image: "detroit-red-wings.png", alternatives: ["Red Wings"] },
    { name: "New York Rangers", image: "new-york-rangers.png", alternatives: ["Rangers"] },
    { name: "Pittsburgh Penguins", image: "pittsburgh-penguins.png", alternatives: ["Penguins"] },
    { name: "Philadelphia Flyers", image: "philadelphia-flyers.png", alternatives: ["Flyers"] },
    { name: "Edmonton Oilers", image: "edmonton-oilers.png", alternatives: ["Oilers"] },
    { name: "Vancouver Canucks", image: "vancouver-canucks.png", alternatives: ["Canucks"] },
    { name: "Calgary Flames", image: "calgary-flames.png", alternatives: ["Flames"] },
    { name: "Winnipeg Jets", image: "winnipeg-jets.png", alternatives: ["Jets"] },
    { name: "New Jersey Devils", image: "new-jersey-devils.png", alternatives: ["Devils"] },
    { name: "Colorado Avalanche", image: "colorado-avalanche.png", alternatives: ["Avalanche", "Avs"] },
    { name: "Los Angeles Kings", image: "los-angeles-kings.png", alternatives: ["Kings"] },
    { name: "Dallas Stars", image: "dallas-stars.png", alternatives: ["Stars"] },
    { name: "Minnesota Wild", image: "minnesota-wild.png", alternatives: ["Wild"] },
    { name: "Tampa Bay Lightning", image: "tampa-bay-lightning.png", alternatives: ["Lightning", "Bolts"] },
    { name: "Florida Panthers", image: "florida-panthers.png", alternatives: ["Panthers"] },
    { name: "Vegas Golden Knights", image: "vegas-golden-knights.png", alternatives: ["Golden Knights", "Knights"] },
    { name: "Seattle Kraken", image: "seattle-kraken.png", alternatives: ["Kraken"] },
    { name: "Nashville Predators", image: "nashville-predators.png", alternatives: ["Predators", "Preds"] },
    { name: "Carolina Hurricanes", image: "carolina-hurricanes.png", alternatives: ["Hurricanes", "Canes"] },
    { name: "New York Islanders", image: "new-york-islanders.png", alternatives: ["Islanders", "Isles"] },
    { name: "Washington Capitals", image: "washington-capitals.png", alternatives: ["Capitals", "Caps"] },
    { name: "St. Louis Blues", image: "st-louis-blues.png", alternatives: ["Blues"] },
    { name: "San Jose Sharks", image: "san-jose-sharks.png", alternatives: ["Sharks"] },
    { name: "Ottawa Senators", image: "ottawa-senators.png", alternatives: ["Senators", "Sens"] },
    { name: "Buffalo Sabres", image: "buffalo-sabres.png", alternatives: ["Sabres"] },
    { name: "Anaheim Ducks", image: "anaheim-ducks.png", alternatives: ["Ducks"] },
    { name: "Columbus Blue Jackets", image: "columbus-blue-jackets.png", alternatives: ["Blue Jackets", "Jackets"] },
    { name: "Utah Mammoth", image: "utah-mammoth.png", alternatives: ["Mammoth"] },
  ],
};

// const ChilisCategory: CategoryMetadata = {
//   name: "Chilis",
//   folder: "chilis",
//   examples: [],
// };

const TaylorSwiftCompleteTitleCategory: CategoryMetadata = {
  name: "Taylor Swift: Complete the Song Title",
  folder: "taylor-swift-complete-the-song-title",
  examples: [
  {
    "name": "Summer",
    "text": "Cruel ____",
    "alternatives": []
  },
  {
    "name": "Space",
    "text": "Blank ____",
    "alternatives": []
  },
  {
    "name": "Forever",
    "text": "I Don't Wanna Live ____",
    "alternatives": []
  },
  {
    "name": "Shake",
    "text": "____ It Off",
    "alternatives": []
  },
  {
    "name": "Ophelia",
    "text": "The Fate of ____",
    "alternatives": []
  },
  {
    "name": "Blame",
    "text": "Don't ____ Me",
    "alternatives": []
  },
  {
    "name": "Made",
    "text": "Look What You ____ Me Do",
    "alternatives": []
  },
  {
    "name": "Well",
    "text": "All Too ____",
    "alternatives": []
  },
  {
    "name": "Story",
    "text": "Love ____",
    "alternatives": []
  },
  {
    "name": "Wildest",
    "text": "____ Dreams",
    "alternatives": []
  },
  {
    "name": "Trouble",
    "text": "I Knew You Were ____.",
    "alternatives": []
  },
  {
    "name": "Belong",
    "text": "You ____ With Me",
    "alternatives": []
  },
  {
    "name": "Calm",
    "text": "You Need To ____ Down",
    "alternatives": []
  },
  {
    "name": "Ready",
    "text": "...____ For It?",
    "alternatives": []
  },
  {
    "name": "The",
    "text": "____ Man",
    "alternatives": []
  },
  {
    "name": "Getaway",
    "text": "____ Car",
    "alternatives": []
  },
  {
    "name": "Kid",
    "text": "You're On Your Own, ____",
    "alternatives": []
  },
  {
    "name": "ricochet",
    "text": "my tears ____",
    "alternatives": []
  },
  {
    "name": "Lavender",
    "text": "____ Haze",
    "alternatives": []
  },
  {
    "name": "Rain",
    "text": "Midnight ____",
    "alternatives": []
  },
  {
    "name": "Broken",
    "text": "I Can Do It With a ____ Heart",
    "alternatives": []
  },
  {
    "name": "Rings",
    "text": "Paper ____",
    "alternatives": []
  },
  {
    "name": "champagne",
    "text": "____ problems",
    "alternatives": []
  },
  {
    "name": "Together",
    "text": "We Are Never Ever Getting Back ____",
    "alternatives": []
  },
  {
    "name": "1",
    "text": "the ____",
    "alternatives": [
      "one"
    ]
  },
  {
    "name": "Blood",
    "text": "Bad ____",
    "alternatives": []
  },
  {
    "name": "illicit",
    "text": "____ affairs",
    "alternatives": []
  },
  {
    "name": "Game",
    "text": "End ____",
    "alternatives": []
  },
  {
    "name": "Sin",
    "text": "Guilty as ____?",
    "alternatives": []
  },
  {
    "name": "Want",
    "text": "Call It What You ____",
    "alternatives": []
  },
  {
    "name": "Loved",
    "text": "The Way I ____ You",
    "alternatives": []
  },
  {
    "name": "trying",
    "text": "this is me ____",
    "alternatives": []
  },
  {
    "name": "Over",
    "text": "Is It ____ Now?",
    "alternatives": []
  },
  {
    "name": "Bad",
    "text": "I Did Something ____",
    "alternatives": []
  },
  {
    "name": "The",
    "text": "____ Archer",
    "alternatives": []
  },
  {
    "name": "Heartbreak",
    "text": "Miss Americana & The ____ Prince",
    "alternatives": []
  },
  {
    "name": "Down",
    "text": "____ Bad",
    "alternatives": []
  },
  {
    "name": "invisible",
    "text": "____ string",
    "alternatives": []
  },
  {
    "name": "left",
    "text": "right where you ____ me",
    "alternatives": []
  },
  {
    "name": "Beach",
    "text": "Snow On The ____",
    "alternatives": []
  },
  {
    "name": "December",
    "text": "Back To ____",
    "alternatives": []
  },
  {
    "name": "Vigilante",
    "text": "____ Shit",
    "alternatives": []
  },
  {
    "name": "Before",
    "text": "All Of The Girls You Loved ____",
    "alternatives": []
  },
  {
    "name": "Perfectly",
    "text": "Mr. ____ Fine",
    "alternatives": []
  },
  {
    "name": "Our",
    "text": "____ Song",
    "alternatives": []
  },
  {
    "name": "Cornelia",
    "text": "____ Street",
    "alternatives": []
  },
  {
    "name": "dynasty",
    "text": "the last great american ____",
    "alternatives": []
  },
  {
    "name": "Afraid",
    "text": "Who's ____ of Little Old Me?",
    "alternatives": []
  },
  {
    "name": "tolerate",
    "text": "____ it",
    "alternatives": []
  },
  {
    "name": "School",
    "text": "So High ____",
    "alternatives": []
  },
  {
    "name": "London",
    "text": "____ Boy",
    "alternatives": []
  },
  {
    "name": "Talk",
    "text": "Now That We Don't ____",
    "alternatives": []
  },
  {
    "name": "London",
    "text": "So Long, ____",
    "alternatives": []
  },
  {
    "name": "Toys",
    "text": "My Boy Only Breaks His Favorite ____",
    "alternatives": []
  },
  {
    "name": "Existed",
    "text": "I Forgot That You ____",
    "alternatives": []
  },
  {
    "name": "Elizabeth",
    "text": "____ Taylor",
    "alternatives": []
  },
  {
    "name": "Losing",
    "text": "You're ____ Me",
    "alternatives": []
  },
  {
    "name": "False",
    "text": "____ God",
    "alternatives": []
  },
  {
    "name": "Daddy",
    "text": "But ____ I Love Him",
    "alternatives": []
  },
  {
    "name": "This",
    "text": "____ Love",
    "alternatives": []
  },
  {
    "name": "War",
    "text": "The Great ____",
    "alternatives": []
  },
  {
    "name": "King",
    "text": "____ Of My Heart",
    "alternatives": []
  },
  {
    "name": "Thousand",
    "text": "Death By A ____ Cuts",
    "alternatives": []
  },
  {
    "name": "Sweet",
    "text": "____ Nothing",
    "alternatives": []
  },
  {
    "name": "Woods",
    "text": "Out Of The ____",
    "alternatives": []
  },
  {
    "name": "Should've",
    "text": "Would've, Could've, ____",
    "alternatives": []
  },
  {
    "name": "gold",
    "text": "____ rush",
    "alternatives": []
  },
  {
    "name": "Smallest",
    "text": "The ____ Man Who Ever Lived",
    "alternatives": []
  },
  {
    "name": "Figure",
    "text": "Father ____",
    "alternatives": []
  },
  {
    "name": "crime",
    "text": "no body, no ____",
    "alternatives": []
  },
  {
    "name": "Knows",
    "text": "I Think He ____",
    "alternatives": []
  },
  {
    "name": "See",
    "text": "I Can ____ You",
    "alternatives": []
  },
  {
    "name": "season",
    "text": "‘tis the damn ____",
    "alternatives": []
  },
  {
    "name": "Hands",
    "text": "Dancing With Our ____ Tied",
    "alternatives": []
  },
  {
    "name": "Poets",
    "text": "The Tortured ____ Department",
    "alternatives": []
  },
  {
    "name": "Romantics",
    "text": "New ____",
    "alternatives": []
  },
  {
    "name": "Li$t",
    "text": "Wi$h ____",
    "alternatives": [
      "List"
    ]
  },
  {
    "name": "Showgirl",
    "text": "The Life of a ____",
    "alternatives": []
  },
  {
    "name": "Changed",
    "text": "Everything Has ____",
    "alternatives": []
  },
  {
    "name": "Farm",
    "text": "Christmas Tree ____",
    "alternatives": []
  },
  {
    "name": "York",
    "text": "Welcome To New ____",
    "alternatives": []
  },
  {
    "name": "Nothing",
    "text": "____ New",
    "alternatives": []
  },
  {
    "name": "The",
    "text": "____ Alchemy",
    "alternatives": []
  },
  {
    "name": "Bottle",
    "text": "Message In A ____",
    "alternatives": []
  },
  {
    "name": "Different",
    "text": "Hits ____",
    "alternatives": []
  },
  {
    "name": "Think",
    "text": "I Bet You ____ About Me",
    "alternatives": []
  },
  {
    "name": "The",
    "text": "____ Prophecy",
    "alternatives": []
  },
  {
    "name": "Go",
    "text": "Say Don't ____",
    "alternatives": []
  },
  {
    "name": "Highway",
    "text": "____ Don't Care",
    "alternatives": []
  },
  {
    "name": "Things",
    "text": "This Is Why We Can't Have Nice ____",
    "alternatives": []
  },
  {
    "name": "Year's",
    "text": "New ____ Day",
    "alternatives": []
  },
  {
    "name": "Friendship",
    "text": "Ruin The ____",
    "alternatives": []
  },
  {
    "name": "mad",
    "text": "____ woman",
    "alternatives": []
  },
  {
    "name": "Slammer",
    "text": "Fresh Out The ____",
    "alternatives": []
  },
  {
    "name": "Romantic",
    "text": "Actually ____",
    "alternatives": []
  },
  {
    "name": "cowboy",
    "text": "____ like me",
    "alternatives": []
  },
  {
    "name": "Guitar",
    "text": "Teardrops On My ____",
    "alternatives": []
  },
  {
    "name": "short",
    "text": "long story ____",
    "alternatives": []
  },
  {
    "name": "Revenge",
    "text": "Better Than ____",
    "alternatives": []
  },
  {
    "name": "Burn",
    "text": "Picture To ____",
    "alternatives": []
  }
],
};

const PopMusicGuessArtistCategory: CategoryMetadata = {
  name: "Pop Music: Guess the Artist",
  folder: "pop-music-guess-the-artist",
  examples: [
  {
    "name": "The Weeknd",
    "text": "Blinding Lights",
    "alternatives": []
  },
  {
    "name": "Ed Sheeran",
    "text": "Shape of You",
    "alternatives": []
  },
  {
    "name": "Harry Styles",
    "text": "As It Was",
    "alternatives": []
  },
  {
    "name": "Post Malone",
    "text": "Sunflower",
    "alternatives": [
      "Swae Lee",
      "Post Malone & Swae Lee"
    ]
  },
  {
    "name": "Lewis Capaldi",
    "text": "Someone You Loved",
    "alternatives": []
  },
  {
    "name": "Lady Gaga",
    "text": "Die With A Smile",
    "alternatives": [
      "Bruno Mars",
      "Lady Gaga & Bruno Mars"
    ]
  },
  {
    "name": "Billie Eilish",
    "text": "BIRDS OF A FEATHER",
    "alternatives": []
  },
  {
    "name": "Coldplay",
    "text": "Yellow",
    "alternatives": []
  },
  {
    "name": "Vance Joy",
    "text": "Riptide",
    "alternatives": []
  },
  {
    "name": "Imagine Dragons",
    "text": "Believer",
    "alternatives": []
  },
  {
    "name": "Glass Animals",
    "text": "Heat Waves",
    "alternatives": []
  },
  {
    "name": "The Chainsmokers",
    "text": "Closer",
    "alternatives": [
      "Halsey",
      "The Chainsmokers & Halsey",
      "Chainsmokers"
    ]
  },
  {
    "name": "OneRepublic",
    "text": "Counting Stars",
    "alternatives": []
  },
  {
    "name": "James Arthur",
    "text": "Say You Won't Let Go",
    "alternatives": []
  },
  {
    "name": "Bruno Mars",
    "text": "Locked out of Heaven",
    "alternatives": []
  },
  {
    "name": "Coldplay",
    "text": "Viva La Vida",
    "alternatives": []
  },
  {
    "name": "Tones And I",
    "text": "Dance Monkey",
    "alternatives": []
  },
  {
    "name": "Shawn Mendes",
    "text": "Señorita",
    "alternatives": [
      "Camila Cabello",
      "Shawn Mendes & Camila Cabello"
    ]
  },
  {
    "name": "Justin Bieber",
    "text": "Love Yourself",
    "alternatives": []
  },
  {
    "name": "Michael Jackson",
    "text": "Billie Jean",
    "alternatives": []
  },
  {
    "name": "Dua Lipa",
    "text": "Don't Start Now",
    "alternatives": []
  },
  {
    "name": "Avicii",
    "text": "Wake Me Up",
    "alternatives": [
      "Aloe Blacc"
    ]
  },
  {
    "name": "Benson Boone",
    "text": "Beautiful Things",
    "alternatives": []
  },
  {
    "name": "Sabrina Carpenter",
    "text": "Espresso",
    "alternatives": []
  },
  {
    "name": "John Legend",
    "text": "All Of Me",
    "alternatives": []
  },
  {
    "name": "Jung Kook",
    "text": "Seven",
    "alternatives": [
      "Jungkook",
      "Latto",
      "Jung Kook & Latto"
    ]
  },
  {
    "name": "Miley Cyrus",
    "text": "Flowers",
    "alternatives": []
  },
  {
    "name": "Olivia Rodrigo",
    "text": "drivers license",
    "alternatives": []
  },
  {
    "name": "a-ha",
    "text": "Take on Me",
    "alternatives": []
  },
  {
    "name": "Billie Eilish",
    "text": "bad guy",
    "alternatives": []
  },
  {
    "name": "Ariana Grande",
    "text": "7 rings",
    "alternatives": []
  },
  {
    "name": "SZA",
    "text": "Kill Bill",
    "alternatives": []
  },
  {
    "name": "Passenger",
    "text": "Let Her Go",
    "alternatives": []
  },
  {
    "name": "Maroon 5",
    "text": "Payphone",
    "alternatives": [
      "Wiz Khalifa",
      "Maroon 5 & Wiz Khalifa"
    ]
  },
  {
    "name": "Mark Ronson",
    "text": "Uptown Funk",
    "alternatives": [
      "Bruno Mars",
      "Mark Ronson & Bruno Mars"
    ]
  },
  {
    "name": "Charlie Puth",
    "text": "We Don't Talk Anymore",
    "alternatives": [
      "Selena Gomez",
      "Charlie Puth & Selena Gomez"
    ]
  },
  {
    "name": "One Direction",
    "text": "Night Changes",
    "alternatives": []
  },
  {
    "name": "Shakira",
    "text": "Hips Don't Lie",
    "alternatives": [
      "Wyclef Jean",
      "Shakira & Wyclef Jean"
    ]
  },
  {
    "name": "Adele",
    "text": "Someone Like You",
    "alternatives": []
  },
  {
    "name": "Olivia Rodrigo",
    "text": "good 4 u",
    "alternatives": []
  },
  {
    "name": "Mariah Carey",
    "text": "All I Want for Christmas Is You",
    "alternatives": []
  },
  {
    "name": "ROSÉ",
    "text": "APT.",
    "alternatives": [
      "Rose",
      "Bruno Mars",
      "ROSÉ & Bruno Mars"
    ]
  },
  {
    "name": "Zara Larsson",
    "text": "Lush Life",
    "alternatives": []
  },
  {
    "name": "Dua Lipa",
    "text": "Levitating",
    "alternatives": []
  },
  {
    "name": "Taylor Swift",
    "text": "Blank Space",
    "alternatives": []
  },
  {
    "name": "Gotye",
    "text": "Somebody That I Used To Know",
    "alternatives": [
      "Kimbra",
      "Gotye & Kimbra"
    ]
  },
  {
    "name": "Lukas Graham",
    "text": "7 Years",
    "alternatives": []
  },
  {
    "name": "Sam Smith",
    "text": "I'm Not The Only One",
    "alternatives": []
  },
  {
    "name": "Adele",
    "text": "Easy On Me",
    "alternatives": []
  },
  {
    "name": "Jason Mraz",
    "text": "I'm Yours",
    "alternatives": []
  },
  {
    "name": "Camila Cabello",
    "text": "Havana",
    "alternatives": [
      "Young Thug",
      "Camila Cabello & Young Thug"
    ]
  },
  {
    "name": "Lana Del Rey",
    "text": "Summertime Sadness",
    "alternatives": []
  },
  {
    "name": "Doja Cat",
    "text": "Kiss Me More",
    "alternatives": [
      "SZA",
      "Doja Cat & SZA"
    ]
  },
  {
    "name": "Alan Walker",
    "text": "Faded",
    "alternatives": []
  },
  {
    "name": "David Guetta",
    "text": "Titanium",
    "alternatives": [
      "Sia",
      "David Guetta & Sia"
    ]
  },
  {
    "name": "Rihanna",
    "text": "Umbrella",
    "alternatives": [
      "Jay-Z",
      "Rihanna & Jay-Z"
    ]
  },
  {
    "name": "Ruth B.",
    "text": "Dandelions",
    "alternatives": []
  },
  {
    "name": "Conan Gray",
    "text": "Heather",
    "alternatives": []
  },
  {
    "name": "Wham!",
    "text": "Last Christmas",
    "alternatives": []
  },
  {
    "name": "Christina Perri",
    "text": "a thousand years",
    "alternatives": []
  },
  {
    "name": "Lauv",
    "text": "I Like Me Better",
    "alternatives": []
  },
  {
    "name": "Tate McRae",
    "text": "greedy",
    "alternatives": []
  },
  {
    "name": "Sia",
    "text": "Chandelier",
    "alternatives": []
  },
  {
    "name": "BTS",
    "text": "Dynamite",
    "alternatives": [
      "Bangtan Boys",
      "Bangtan Sonyeondan"
    ]
  },
  {
    "name": "Ariana Grande",
    "text": "thank u, next",
    "alternatives": []
  },
  {
    "name": "Chappell Roan",
    "text": "Good Luck, Babe!",
    "alternatives": []
  },
  {
    "name": "Alex Warren",
    "text": "Ordinary",
    "alternatives": []
  },
  {
    "name": "ZAYN",
    "text": "Dusk Till Dawn",
    "alternatives": [
      "Zayn Malik",
      "Sia",
      "ZAYN & Sia"
    ]
  },
  {
    "name": "MAGIC!",
    "text": "Rude",
    "alternatives": []
  },
  {
    "name": "P!nk",
    "text": "Just Give Me a Reason",
    "alternatives": [
      "Pink",
      "Nate Ruess",
      "P!nk & Nate Ruess"
    ]
  },
  {
    "name": "Backstreet Boys",
    "text": "I Want It That Way",
    "alternatives": []
  },
  {
    "name": "Carly Rae Jepsen",
    "text": "Call Me Maybe",
    "alternatives": []
  },
  {
    "name": "ABBA",
    "text": "Dancing Queen",
    "alternatives": []
  },
  {
    "name": "Train",
    "text": "Hey, Soul Sister",
    "alternatives": []
  },
  {
    "name": "Katy Perry",
    "text": "The One That Got Away",
    "alternatives": []
  },
  {
    "name": "DNCE",
    "text": "Cake By The Ocean",
    "alternatives": []
  },
  {
    "name": "Justin Timberlake",
    "text": "CAN'T STOP THE FEELING!",
    "alternatives": []
  },
  {
    "name": "Britney Spears",
    "text": "Toxic",
    "alternatives": []
  },
  {
    "name": "Beyoncé",
    "text": "Halo",
    "alternatives": []
  },
  {
    "name": "Rihanna",
    "text": "Diamonds",
    "alternatives": []
  },
  {
    "name": "Lady Gaga",
    "text": "Bad Romance",
    "alternatives": []
  },
  {
    "name": "One Direction",
    "text": "What Makes You Beautiful",
    "alternatives": []
  },
  {
    "name": "Natasha Bedingfield",
    "text": "Unwritten",
    "alternatives": []
  },
  {
    "name": "Kesha",
    "text": "TiK ToK",
    "alternatives": []
  },
  {
    "name": "Rema",
    "text": "Calm Down",
    "alternatives": [
      "Selena Gomez",
      "Rema & Selena Gomez"
    ]
  },
  {
    "name": "Gracie Abrams",
    "text": "That's So True",
    "alternatives": []
  },
  {
    "name": "Anne-Marie",
    "text": "2002",
    "alternatives": []
  },
  {
    "name": "Ellie Goulding",
    "text": "Love Me Like You Do",
    "alternatives": []
  },
  {
    "name": "Joji",
    "text": "Glimpse of Us",
    "alternatives": []
  },
  {
    "name": "Justin Bieber",
    "text": "Baby",
    "alternatives": [
      "Ludacris",
      "Justin Bieber & Ludacris"
    ]
  },
  {
    "name": "Pharrell Williams",
    "text": "Happy",
    "alternatives": []
  },
  {
    "name": "Whitney Houston",
    "text": "I Wanna Dance With Somebody (Who Loves Me)",
    "alternatives": []
  },
  {
    "name": "Fifth Harmony",
    "text": "Work From Home",
    "alternatives": [
      "Ty Dolla $ign",
      "Ty Dolla Sign",
      "Fifth Harmony & Ty Dolla $ign"
    ]
  },
  {
    "name": "Cyndi Lauper",
    "text": "Girls Just Want to Have Fun",
    "alternatives": []
  },
  {
    "name": "Justin Timberlake",
    "text": "Mirrors",
    "alternatives": []
  },
  {
    "name": "George Michael",
    "text": "Careless Whisper",
    "alternatives": []
  },
  {
    "name": "Jonas Brothers",
    "text": "Sucker",
    "alternatives": []
  },
  {
    "name": "Alicia Keys",
    "text": "If I Ain't Got You",
    "alternatives": []
  },
  {
    "name": "Stephen Sanchez",
    "text": "Until I Found You",
    "alternatives": []
  },
  {
    "name": "Katy Perry",
    "text": "Firework",
    "alternatives": []
  }
],
};

const GuessThatSinetronCategory: CategoryMetadata = {
  "name": "Guess That Sinetron!",
  "folder": "guess-that-sinetron",
  "examples": [
    {
      "name": "Ganteng-Ganteng Serigala",
      "image": "001.jpg",
      "alternatives": [
        "GGS",
        "Ganteng Ganteng Serigala"
      ]
    },
    {
      "name": "Anak Jalanan",
      "image": "002.jpg",
      "alternatives": []
    },
    {
      "name": "Ikatan Cinta",
      "image": "003.jpg",
      "alternatives": []
    },
    {
      "name": "Dunia Terbalik",
      "image": "004.jpg",
      "alternatives": []
    },
    {
      "name": "Mermaid in Love",
      "image": "005.webp",
      "alternatives": []
    },
    {
      "name": "Dari Jendela SMP",
      "image": "006.jpg",
      "alternatives": [
        "DJS"
      ]
    },
    {
      "name": "Preman Pensiun",
      "image": "007.webp",
      "alternatives": []
    },
    {
      "name": "Tukang Bubur Naik Haji",
      "image": "008.jpg",
      "alternatives": [
        "Tukang Bubur Naik Haji the Series",
        "TBNH"
      ]
    },
    {
      "name": "Tukang Ojek Pengkolan",
      "image": "009.png",
      "alternatives": [
        "TOP"
      ]
    },
    {
      "name": "Arti Sahabat",
      "image": "010.jpg",
      "alternatives": []
    },
    {
      "name": "Tendangan Si Madun",
      "image": "011.webp",
      "alternatives": [
        "Tendangan Simadun",
        "Si Madun"
      ]
    },
    {
      "name": "Magic 5",
      "image": "012.webp",
      "alternatives": [
        "Magic Five"
      ]
    },
    {
      "name": "Asmara Gen Z",
      "image": "013.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta Fitri",
      "image": "014.jpg",
      "alternatives": []
    },
    {
      "name": "Para Pencari Tuhan",
      "image": "015.jpg",
      "alternatives": [
        "PPT"
      ]
    },
    {
      "name": "Si Doel Anak Sekolahan",
      "image": "016.jpg",
      "alternatives": [
        "Si Doel"
      ]
    },
    {
      "name": "Bajaj Bajuri",
      "image": "017.png",
      "alternatives": []
    },
    {
      "name": "Bidadari",
      "image": "018.jpg",
      "alternatives": []
    },
    {
      "name": "Anak Langit",
      "image": "019.jpg",
      "alternatives": []
    },
    {
      "name": "Putih Abu-Abu",
      "image": "020.jpg",
      "alternatives": [
        "Putih Abu Abu"
      ]
    },
    {
      "name": "Kepompong",
      "image": "021.jpg",
      "alternatives": []
    },
    {
      "name": "Si Entong",
      "image": "022.webp",
      "alternatives": [
        "Entong"
      ]
    },
    {
      "name": "Panji Manusia Millenium",
      "image": "023.jpg",
      "alternatives": [
        "Panji Manusia Milenium"
      ]
    },
    {
      "name": "Saras 008",
      "image": "024.jpg",
      "alternatives": [
        "Saras"
      ]
    },
    {
      "name": "Jinny oh Jinny",
      "image": "025.webp",
      "alternatives": []
    },
    {
      "name": "Tuyul & Mbak Yul",
      "image": "026.jpg",
      "alternatives": [
        "Tuyul dan Mbak Yul",
        "Tuyul Mbak Yul"
      ]
    },
    {
      "name": "Keluarga Cemara",
      "image": "027.jpg",
      "alternatives": []
    },
    {
      "name": "Tersanjung",
      "image": "028.jpg",
      "alternatives": []
    },
    {
      "name": "Jin dan Jun",
      "image": "029.jpg",
      "alternatives": [
        "Jin & Jun"
      ]
    },
    {
      "name": "Gerhana",
      "image": "030.jpg",
      "alternatives": []
    },
    {
      "name": "Si Cecep",
      "image": "031.jpg",
      "alternatives": []
    },
    {
      "name": "Di Sini Ada Setan",
      "image": "032.jpg",
      "alternatives": []
    },
    {
      "name": "Putri Duyung",
      "image": "033.jpg",
      "alternatives": []
    },
    {
      "name": "Heart Series",
      "image": "034.jpg",
      "alternatives": [
        "Heart the Series"
      ]
    },
    {
      "name": "Monyet Cantik",
      "image": "035.jpg",
      "alternatives": []
    },
    {
      "name": "Benci Bilang Cinta",
      "image": "036.jpg",
      "alternatives": []
    },
    {
      "name": "Islam KTP",
      "image": "037.jpg",
      "alternatives": []
    },
    {
      "name": "Pesantren & Rock n' Roll",
      "image": "038.jpg",
      "alternatives": [
        "Pesantren dan Rock n Roll",
        "Pesantren Rock n Roll"
      ]
    },
    {
      "name": "Putri yang Ditukar",
      "image": "039.jpg",
      "alternatives": []
    },
    {
      "name": "7 Manusia Harimau",
      "image": "040.jpg",
      "alternatives": [
        "Tujuh Manusia Harimau"
      ]
    },
    {
      "name": "Rajawali",
      "image": "041.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta yang Hilang",
      "image": "042.jpg",
      "alternatives": []
    },
    {
      "name": "Orang Ketiga",
      "image": "043.jpg",
      "alternatives": []
    },
    {
      "name": "Anak Sekolahan",
      "image": "044.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta Suci",
      "image": "045.jpg",
      "alternatives": []
    },
    {
      "name": "Samudra Cinta",
      "image": "046.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta Setelah Cinta",
      "image": "047.jpg",
      "alternatives": []
    },
    {
      "name": "Tajwid Cinta",
      "image": "048.jpg",
      "alternatives": []
    },
    {
      "name": "Bidadari Surgamu",
      "image": "049.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta Yasmin",
      "image": "050.jpg",
      "alternatives": []
    },
    {
      "name": "Suci dalam Cinta",
      "image": "051.jpg",
      "alternatives": []
    },
    {
      "name": "Setinggi Bintang di Langit",
      "image": "052.jpg",
      "alternatives": []
    },
    {
      "name": "Bawang Merah Bawang Putih",
      "image": "053.jpg",
      "alternatives": []
    },
    {
      "name": "Cinderella (Apakah Cinta Hanyalah Mimpi?)",
      "image": "054.jpg",
      "alternatives": [
        "Cinderella"
      ]
    },
    {
      "name": "Cahaya",
      "image": "055.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta Bunga",
      "image": "056.jpg",
      "alternatives": []
    },
    {
      "name": "Cinta dan Anugerah",
      "image": "057.jpg",
      "alternatives": []
    },
    {
      "name": "Liontin",
      "image": "058.jpg",
      "alternatives": []
    },
    {
      "name": "Kasih dan Amara",
      "image": "059.jpg",
      "alternatives": []
    },
    {
      "name": "Ustad Fotocopy",
      "image": "060.jpg",
      "alternatives": [
        "Ustaz Fotocopy",
        "Ustadz Fotocopy"
      ]
    },
    {
      "name": "Emak Ijah Pengen ke Mekah",
      "image": "061.jpg",
      "alternatives": [
        "Emak Ijah Pengen ke Mekkah"
      ]
    },
    {
      "name": "Cinta 7 Susun",
      "image": "062.jpg",
      "alternatives": []
    },
    {
      "name": "Amanah Wali",
      "image": "063.jpg",
      "alternatives": []
    },
    {
      "name": "Pangeran",
      "image": "064.jpg",
      "alternatives": []
    },
    {
      "name": "Lorong Waktu",
      "image": "065.png",
      "alternatives": []
    },
    {
      "name": "Catatan Hati Seorang Istri",
      "image": "066.jpg",
      "alternatives": [
        "CHSI"
      ]
    },
    {
      "name": "Siapa Takut Jatuh Cinta",
      "image": "067.jpg",
      "alternatives": [
        "STJC"
      ]
    },
    {
      "name": "Love Story the Series",
      "image": "068.webp",
      "alternatives": [
        "Love Story",
        "LSTS"
      ]
    }
  ]
};

const HipdutHitsCategory: CategoryMetadata = {
  "name": "Hipdut Hits!",
  "folder": "hipdut-hits",
  "examples": [
    {
      "name": "Garam & Madu (Sakit Dadaku)",
      "artist": "Tenxi, Jemsii, Naykilla",
      "audio": {
        "itunesId": 1784652744,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/02/03/87/02038701-9b27-8374-77ff-ea9685273acd/mzaf_11595144849955956941.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/49/13/7e/49137e2e-38f2-213a-11e6-00d5c194c05d/195140103213.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Garam dan Madu",
        "Garam & Madu",
        "Sakit Dadaku"
      ]
    },
    {
      "name": "MMG (My Mine Gueh)",
      "artist": "Naykilla",
      "audio": {
        "itunesId": 6781391180,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/de/38/c4de3885-2634-ed06-3d2d-09cee66e3bc7/mzaf_798183689012272931.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/fb/b2/f5fbb244-5aae-f06b-39e1-ca0ff7422560/820233746380.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "MMG",
        "My Mine Gueh",
        "My Mine Gweh"
      ]
    },
    {
      "name": "Astaga Bercanda",
      "artist": "Akbar Chalay, Mingse",
      "audio": {
        "itunesId": 6764270080,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/4c/88/444c88c1-dfaa-8b96-17fa-dd665757fddb/mzaf_11890782045206176575.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/af/a6/1f/afa61ff7-4276-910c-0121-05a523a3df14/196874351154.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Astaga Becanda"
      ]
    },
    {
      "name": "Kasih Aba Aba",
      "artist": "Naykilla, Tenxi, Jemsii",
      "audio": {
        "itunesId": 1811928792,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/31/4d/76/314d76e9-6d38-d9a3-ba1e-c51e2d6c8f64/mzaf_10826878627314927388.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/da/4a/f5da4afb-e81c-9bc5-580a-ca08d957e38f/199350528170.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Kasih Aba-Aba"
      ]
    },
    {
      "name": "Bintang 5",
      "artist": "Tenxi, Jemsii",
      "audio": {
        "itunesId": 1832971909,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/97/4b/fc/974bfc44-f024-fb8c-fb27-19f19879b4f7/mzaf_18069130671115458250.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/23/ad/bb23ad13-8306-c247-21a4-eda5e6531f64/199538492934.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Bintang Lima"
      ]
    },
    {
      "name": "MALU MALU",
      "artist": "dia, INDAHKUS",
      "audio": {
        "itunesId": 1851140685,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1e/ae/b7/1eaeb768-96d5-7272-16a8-e329c16e3226/mzaf_12642003688977541073.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/44/f5/f0/44f5f025-e3a0-7a65-b95b-2ff959bce326/199806334829.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Malu-Malu"
      ]
    },
    {
      "name": "Aku Dah Lupa",
      "artist": "MikkyZia, F4dli",
      "audio": {
        "itunesId": 1804406369,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/85/61/5e/85615e8a-a291-7352-3632-d74298fb167a/mzaf_10041186183422755346.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a7/3d/80/a73d8019-6646-6a48-411f-78744bfb7af5/3617390765036.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Aku Sudah Lupa"
      ]
    },
    {
      "name": "Ngga Dulu",
      "artist": "Akbar Chalay, Zynakal, ciloqciliq",
      "audio": {
        "itunesId": 1845056931,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/eb/28/3d/eb283d6d-48ac-e382-cafe-0ea9bb496aa2/mzaf_9782303124271754601.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/a9/75/52a9750a-95e3-8e1f-c681-24cafca1283c/7300346461798.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Nggak Dulu",
        "Enggak Dulu",
        "Ga Dulu"
      ]
    },
    {
      "name": "EEEE A",
      "artist": "dia",
      "audio": {
        "itunesId": 1851140680,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/a9/fa/a5a9fa9f-1287-20a1-d2da-bfad8860ea4c/mzaf_6266613926111230407.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/44/f5/f0/44f5f025-e3a0-7a65-b95b-2ff959bce326/199806334829.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "LUPA!",
      "artist": "Neona",
      "audio": {
        "itunesId": 1885787812,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e1/c4/95/e1c495b5-d909-6652-3491-6a2ea5f8bb4a/mzaf_12327084275226659294.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/83/10/26/83102626-44f5-d062-1bff-67ca928df1ee/26UMGIM25668.rgb.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Lupa"
      ]
    },
    {
      "name": "SUPER EKSIS",
      "artist": "Naufal Syachreza",
      "audio": {
        "itunesId": 1885368190,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/16/31/01/1631013a-5510-1dea-76cb-3a67b07c5a2f/mzaf_5163763878276355105.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2b/04/b8/2b04b878-4042-a405-7654-7c766a3f9f98/820200654632.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Jangan Calling",
      "artist": "Ova Libenovo, OHSHALLE, Meeiiya",
      "audio": {
        "itunesId": 1847081810,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/47/28/89/47288938-cd01-4c26-a9fa-c1b8a33104e6/mzaf_7229283271700026737.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/81/b1/98/81b19863-709d-0efa-c91a-d6cba2cd53c8/artwork.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Paling Wow",
      "artist": "Norsa Cartel",
      "audio": {
        "itunesId": 1891514921,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/c9/4a/3ac94a7a-9ad0-f59f-66e1-fd1b093d7300/mzaf_8346548221471060071.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/13/18/1a/13181a30-a6ac-b7a9-01d5-9cea2db236f7/859735652943_cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Terus Kumaha",
      "artist": "Norsa Cartel",
      "audio": {
        "itunesId": 1891515689,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/09/50/270950fb-524c-c0a4-f6e0-d6e83a2a1367/mzaf_6831987772577350467.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e4/99/7f/e4997f71-3314-c67c-762b-a1ebe5dda7a4/859735653094_cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Perkasa",
      "artist": "Norsa Cartel",
      "audio": {
        "itunesId": 1890974067,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/06/78/3a067887-0c5a-a893-f1b4-e3ede7c9aa16/mzaf_10265046245848283382.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d2/1c/96/d21c96ce-4194-ec22-4080-bf135c0ae2cf/859735503153_cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fantasi",
      "artist": "Norsa Cartel",
      "audio": {
        "itunesId": 1891397945,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b2/e7/54/b2e7544b-3c2f-c763-f65f-8d3f27d52549/mzaf_11445381864030293440.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/af/af/bf/afafbf91-634f-e16b-8a71-68c8890ccbfe/859735636684_cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Belalang Kupu-kupu",
      "artist": "Ova Libenovo, OHSHALLE, Meeiiya",
      "audio": {
        "itunesId": 1892702833,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fb/57/85/fb578509-b99c-e538-a250-f0b901f2f55a/mzaf_17871268768479971865.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/27/5f/94/275f9469-b5d8-f373-82fb-e1c67c805d45/artwork.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Belalang Kupu Kupu"
      ]
    },
    {
      "name": "Kok Masih Rindu?",
      "artist": "Akbar Chalay, Mingse",
      "audio": {
        "itunesId": 6810373095,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0a/70/3b/0a703b49-8790-7638-98ae-23dde5a628fc/mzaf_121778328052436634.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/65/c2/ff/65c2ff5f-5a0e-f3c4-a25d-ae6f54d02a44/196874750902.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Kok Masih Rindu"
      ]
    },
    {
      "name": "Emang Boleh?",
      "artist": "Akbar Chalay, Remora Xian",
      "audio": {
        "itunesId": 6790545600,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/75/b5/2775b55a-089f-e920-4a83-82511600526a/mzaf_7938209552752068188.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b9/43/e1/b943e101-05e5-a250-3efb-22f67486e029/823375306368_Cover.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Emang Boleh"
      ]
    },
    {
      "name": "Apanya Dong",
      "artist": "MikkyZia, Zara Leola",
      "audio": {
        "itunesId": 1857876318,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/1b/f5/6f1bf580-88fd-b44c-e004-21867488a3d2/mzaf_3751664917931234014.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/fe/f4/78fef4ec-f522-3133-0f44-cb940abbb78b/196873893808.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "bentar lagi sayang",
      "artist": "INDAHKUS, dia",
      "audio": {
        "itunesId": 6780535119,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e4/aa/ab/e4aaabdc-194d-d9f9-00b4-c0e1ec1d62cf/mzaf_8322061670165707535.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/30/be/66/30be6630-825d-08e6-4e1f-0691fd34e1dd/820233687089.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tetep Kowe",
      "artist": "Nisa Farella",
      "audio": {
        "itunesId": 6797713637,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e8/aa/23/e8aa2341-0f0c-dd05-189d-f41d7b92dd89/mzaf_5746374083265871366.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6a/c9/d6/6ac9d623-a291-865b-d731-cd3f3adc3e8f/885288201048.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Tetap Kowe"
      ]
    },
    {
      "name": "Geleng Geleng",
      "artist": "Naykilla, Yung Caters",
      "audio": {
        "itunesId": 1843310720,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/f1/a6/c7f1a61b-e93f-61bf-d42e-7b71ce3c8f41/mzaf_15977802395591775690.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/41/7b/ed/417bed1c-09d2-39a8-2fee-3199f49a9da2/199538982213.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Geleng-Geleng"
      ]
    },
    {
      "name": "Bayangno Awakmu",
      "artist": "Tenxi, Jemsii",
      "audio": {
        "itunesId": 1832971910,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/c4/92/c3c492ac-8eb0-2abd-0cc0-429266ed5900/mzaf_6845424247642939866.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/23/ad/bb23ad13-8306-c247-21a4-eda5e6531f64/199538492934.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Paling Sabi",
      "artist": "Tenxi, RYO, dia, Jemsii",
      "audio": {
        "itunesId": 1832972261,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8a/e5/f0/8ae5f00e-6dc4-354d-6a9a-9a6e54b88fa2/mzaf_8738571296751821661.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/23/ad/bb23ad13-8306-c247-21a4-eda5e6531f64/199538492934.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "hoRRReg",
      "artist": "Tenxi, Naufal Syachreza, Jemsii",
      "audio": {
        "itunesId": 1832972272,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e0/5d/64/e05d64da-0b03-07d5-1f0c-47eb44604e9a/mzaf_15080627825859891372.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/23/ad/bb23ad13-8306-c247-21a4-eda5e6531f64/199538492934.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Horeg",
        "Horreg"
      ]
    },
    {
      "name": "Yodah ku Selingkuh",
      "artist": "Tenxi, lucidrari, Jemsii",
      "audio": {
        "itunesId": 1832972268,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/07/32/46/07324622-aa16-94aa-1a05-3a6d6b6daf52/mzaf_4540152619295739250.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/23/ad/bb23ad13-8306-c247-21a4-eda5e6531f64/199538492934.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Yaudah Ku Selingkuh"
      ]
    },
    {
      "name": "LIGA BESAR",
      "artist": "Tenxi, dia, Concerto",
      "audio": {
        "itunesId": 6782000330,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6e/5e/43/6e5e4387-ed7b-8193-059a-0c1a4a6af12c/mzaf_12727738140488586864.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c3/6e/06/c36e060f-04de-e166-6eb9-7d284f1796e0/820233682480.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "ROPANG",
      "artist": "Denny Caknan, NDX A.K.A.",
      "audio": {
        "itunesId": 1842815209,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/7c/a3/0c7ca367-e9ca-f293-5ee1-ebf747d67318/mzaf_1764917455461734031.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7c/5d/e6/7c5de627-a168-4a50-22ab-f04791979b5e/cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sayang",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 1609631657,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/b9/4a/1db94a14-ab7b-1205-7acd-e0161152fc3a/mzaf_2876255370801120606.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/44/28/114428fe-1177-5c92-ca70-a2de125bad63/cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kelingan Mantan",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 1741037692,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/29/24/f6/2924f653-3a37-764e-c4ea-584e0c07e7d1/mzaf_15042015497214400974.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/18/9d/db/189ddb2d-efca-942c-c1a0-d0dfa19d23bf/cover.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ditinggal Rabi",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 1861867360,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e2/95/ea/e295ea55-2e07-bf0a-8105-29d5be942b29/mzaf_10572214656572179399.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f3/c4/a2/f3c4a2a8-da7e-1241-f962-7f08d05202f4/5941.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ego Wong Tuo - HipHop Dangdut Version",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 6767542186,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7b/3f/f8/7b3ff803-eaaf-e612-55c4-e883eebdb0df/mzaf_15988559069083202439.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/18/1f/0e181f23-7036-5ddb-ad8a-baf428432b75/1014370.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Ego Wong Tuo"
      ]
    },
    {
      "name": "Kimcil Kepolen",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 1771156604,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3e/4b/f9/3e4bf9b9-dd66-10a8-7fba-3a9a23331f5f/mzaf_16037545115685912344.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/81/2c/09/812c09ad-e453-9543-6fcf-bfcd38eecaa6/198846320076.jpg/600x600bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Nemen (HipHop)",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 1861748909,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b8/f9/cc/b8f9cc03-892e-e4ac-5865-8bf50b6a041d/mzaf_11163734773773677107.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4a/98/eb/4a98eba2-bbfd-b4ca-7afc-1ac7e3534e2a/5566.jpg/600x600bb.jpg"
      },
      "alternatives": [
        "Nemen"
      ]
    },
    {
      "name": "Apa Kabar Mantan",
      "artist": "NDX A.K.A.",
      "audio": {
        "itunesId": 1861747781,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ca/3e/81/ca3e817c-5cfd-9a30-d9c1-2d19dff1790d/mzaf_12623610255508508885.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b1/51/45/b15145db-759b-6ce1-c0b3-3776c0023bc1/15474.jpg/600x600bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WorkbookMusicCategory0: CategoryMetadata = {
  "name": "Anime Openings",
  "folder": "anime-openings",
  "examples": [
    {
      "name": "Gurenge",
      "artist": "LiSA",
      "audio": {
        "itunesId": 1538286723,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/45/22/d7452274-6107-7ace-420b-1b509d55d067/mzaf_15546458713313472040.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b3/ae/3b/b3ae3bd0-47cc-6349-1d0d-a01928796a62/jacket_VVXX00432B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "紅蓮華",
        "Demon Slayer",
        "Kimetsu no Yaiba"
      ]
    },
    {
      "name": "Unravel",
      "artist": "TK from Ling tosite sigure",
      "audio": {
        "itunesId": 1538098094,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3e/6b/f2/3e6bf2a5-f547-f33f-615f-7b8a37d5bbed/mzaf_13110023540909055333.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b5/28/30/b5283070-a9c6-29ba-6644-635f566f26a4/jacket_AICL02717B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Tokyo Ghoul"
      ]
    },
    {
      "name": "KICK BACK",
      "artist": "Kenshi Yonezu",
      "audio": {
        "itunesId": 1648272180,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/2d/45/862d4572-805c-3a72-49a4-905a8c327888/mzaf_14805576631717868964.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/4e/a8/75/4ea875d1-bdb6-9b83-185a-646391cbffbd/4547366589849.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Chainsaw Man"
      ]
    },
    {
      "name": "departure!",
      "artist": "Masatoshi Ono",
      "audio": {
        "itunesId": 551273032,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/e5/97/56e5974a-21f7-efdc-dd50-b46269ac9738/mzaf_16570227010377914572.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e4/17/71/e4177141-073d-0426-befc-a96bbff30559/4988021000765.png/100x100bb.jpg"
      },
      "alternatives": [
        "Hunter x Hunter",
        "Hunter × Hunter",
        "HxH"
      ]
    },
    {
      "name": "Colors",
      "artist": "FLOW",
      "audio": {
        "itunesId": 1536479348,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/c5/8d/47c58df5-a1fb-0229-7a06-2d2a50fc88dd/mzaf_13383564351589602080.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/1e/a2/42/1ea24243-7576-3a3e-d1f5-c4955234249a/jacket_KSXX00441B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Code Geass",
        "Code Geass: Lelouch of the Rebellion"
      ]
    },
    {
      "name": "Kiss of Death",
      "artist": "Mika Nakashima",
      "audio": {
        "itunesId": 1530323904,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/1d/43/141d4333-acbb-a721-4889-519c9017f285/mzaf_2079807701704169295.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/70/44/be/7044bef7-95fc-6e8d-06b8-cf7f992178de/4547366474497.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Darling in the Franxx"
      ]
    },
    {
      "name": "the WORLD",
      "artist": "NIGHTMARE",
      "audio": {
        "itunesId": 279778131,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/62/87/b6/6287b64a-c100-c617-3f7c-c456e3239ec1/mzaf_13555479733014526931.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e9/8c/2d/e98c2d58-ddb6-37e6-e2dd-f8daa76b43d3/VPCC-81559_990000.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Death Note"
      ]
    },
    {
      "name": "Blue Bird",
      "artist": "Ikimonogakari",
      "audio": {
        "itunesId": 1536256935,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/28/d8/ea/28d8ead9-3ac1-f997-ab0e-84c337a00325/mzaf_15500955419365045661.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a9/9e/68/a99e6863-f96e-2efe-ca2a-18f77fe73da1/4988010034641.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "ブルーバード",
        "Naruto Shippuden",
        "Naruto"
      ]
    },
    {
      "name": "Silhouette",
      "artist": "KANA-BOON",
      "audio": {
        "itunesId": 1538157315,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/46/f6/8b/46f68b4a-fb0f-b118-4f1f-6b464e5e6579/mzaf_11941046521694916490.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/32/6b/cc/326bcc4d-5c22-1451-4935-4d693cde2ad1/jacket_KSCL02535B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "シルエット",
        "Naruto Shippuden",
        "Naruto"
      ]
    },
    {
      "name": "Rose",
      "artist": "ANNA TSUCHIYA inspi' NANA(BLACK STONES)",
      "audio": {
        "itunesId": 160606240,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9d/41/00/9d4100ad-22a3-6f16-b375-dbaa464a2628/mzaf_3442231744313314523.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/83/8f/43/838f4327-f9b3-331f-6377-85f6fe7e3620/mzi.ipqpwbav.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Nana"
      ]
    },
    {
      "name": "Netsujo No Spectrum",
      "artist": "Ikimonogakari",
      "audio": {
        "itunesId": 1089186534,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4c/84/86/4c848627-41f1-8369-487f-a08dc22bd55c/mzaf_15641042194104997963.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/48/f2/f7/48f2f77a-1229-2f65-87da-5efa9dab85b1/886445760033.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Netsujou no Spectrum",
        "熱情のスペクトラム",
        "The Seven Deadly Sins",
        "Seven Deadly Sins",
        "Nanatsu no Taizai"
      ]
    },
    {
      "name": "Black Catcher",
      "artist": "VK Blanka",
      "audio": {
        "itunesId": 1498206296,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9a/94/e3/9a94e3e6-3962-f94f-a9c7-bd2edd94c160/mzaf_3876893776099974381.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/b8/ce/cc/b8cecc3a-b313-6877-a417-6ce6cace0876/ANTCD-A0000001193.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Black Clover"
      ]
    },
    {
      "name": "Seven Deadly Sins",
      "artist": "MAN WITH A MISSION",
      "audio": {
        "itunesId": 1537452458,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/5c/4e/545c4e49-9f9e-b8ce-40f4-e6a7b7c08ef4/mzaf_2240046628637159749.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/52/61/bb/5261bba8-10a1-ee6f-454a-c148d7b87c74/jacket_SRCL08684B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Seven Deadly Sins",
        "Nanatsu no Taizai"
      ]
    },
    {
      "name": "Shinzo wo Sasageyo!",
      "artist": "Linked Horizon",
      "audio": {
        "itunesId": 1229977150,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/79/07/f9/7907f947-b24b-ab06-6475-40a16a0574d3/mzaf_10430669270296508039.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/fa/1b/64/fa1b6416-bbe0-9237-e07f-8d2ccb8325e8/PCSP_02251.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Shinzou wo Sasageyo!",
        "Shinzo wo Sasageyo",
        "心臓を捧げよ",
        "Attack on Titan",
        "Shingeki no Kyojin",
        "AOT"
      ]
    },
    {
      "name": "Kawakiwoameku",
      "artist": "Minami",
      "audio": {
        "itunesId": 1725802551,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9f/5b/42/9f5b426a-412b-7521-0675-212b1a1bf2c4/mzaf_7871027098730379402.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ab/d6/b1/abd6b1ab-8ced-121a-21ea-5399bb37f536/5054197950636.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Kawaki wo Ameku",
        "カワキヲアメク",
        "Domestic Girlfriend",
        "Domestic na Kanojo"
      ]
    },
    {
      "name": "Red Swan (feat. HYDE)",
      "artist": "YOSHIKI",
      "audio": {
        "itunesId": 1436825394,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/a5/21/aba521b2-1931-2ff6-5d2a-40953a757993/mzaf_10633737123938191815.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/16/81/71/1681712b-479b-7e91-a9cd-51fe8973dab7/PCCA_70532.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Red Swan",
        "Attack on Titan",
        "Shingeki no Kyojin",
        "AOT"
      ]
    },
    {
      "name": "The Day",
      "artist": "Porno Graffitti",
      "audio": {
        "itunesId": 1119496702,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6a/5a/57/6a5a570e-6a98-f3b3-a30a-782e02f59c0c/mzaf_15658015507799278484.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music60/v4/e7/51/2f/e7512ff4-2306-125b-e67f-890dd93c3e03/886445939736.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "My Hero Academia",
        "Boku no Hero Academia",
        "MHA"
      ]
    },
    {
      "name": "Kyouran Hey Kids!!",
      "artist": "THE ORAL CIGARETTES",
      "audio": {
        "itunesId": 1838917398,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/02/da/c8/02dac8e6-70b5-fc0a-d31d-bf4cab7bc4c2/mzaf_4998254113717568575.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/39/9b/7c/399b7cf8-7d45-1cf0-8530-8801d6899d76/25UMGIM94011.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Noragami Aragoto",
        "Noragami"
      ]
    },
    {
      "name": "Guren No Yumiya",
      "artist": "Linked Horizon",
      "audio": {
        "itunesId": 666788983,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2a/40/a2/2a40a2cb-db11-cba9-1cf5-3af116422559/mzaf_13163169508142169061.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/68/3d/2b/683d2b87-f72d-9aa1-c6a5-956d3d25c80e/PCCA_03837_itunes.png/100x100bb.jpg"
      },
      "alternatives": [
        "紅蓮の弓矢",
        "Attack on Titan",
        "Shingeki no Kyojin",
        "AOT"
      ]
    },
    {
      "name": "Touch off",
      "artist": "UVERworld",
      "audio": {
        "itunesId": 1538276685,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/30/aa/0330aaf5-2ad1-7987-ba1e-d4b8e913198d/mzaf_12426343895081500874.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f6/e5/a1/f6e5a112-67bc-ce31-466d-c37c6c4f1f74/jacket_SRCL11329B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Promised Neverland",
        "Yakusoku no Neverland",
        "Promised Neverland"
      ]
    },
    {
      "name": "World End",
      "artist": "FLOW",
      "audio": {
        "itunesId": 1536479350,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/cf/26/a2cf267d-6bfd-f12c-b597-5943bf28b73c/mzaf_18111112060306548886.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/1e/a2/42/1ea24243-7576-3a3e-d1f5-c4955234249a/jacket_KSXX00441B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Code Geass",
        "Code Geass: Lelouch of the Rebellion R2"
      ]
    },
    {
      "name": "Centimeter",
      "artist": "the peggies",
      "audio": {
        "itunesId": 1536319030,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/f7/d1/c7f7d1fe-cd03-ee36-59c4-7c3ae85f7521/mzaf_1257827614484973085.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d2/04/bc/d204bc07-3646-96b8-2503-8e09ef0157e6/jacket_ESXX02233B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Rent-a-Girlfriend",
        "Rent a Girlfriend",
        "Kanojo Okarishimasu",
        "Kanokari"
      ]
    },
    {
      "name": "Boku no Sensou",
      "artist": "Shinsei kamattechan",
      "audio": {
        "itunesId": 1552682825,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/bc/a9/b3bca922-f39a-ebd5-4335-3d834099b6b9/mzaf_4189981171359419875.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/bd/3a/0d/bd3a0d84-ffb0-28b1-fe57-25d2739ebdf4/PCSP_03410.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "My War",
        "Attack on Titan",
        "Shingeki no Kyojin",
        "AOT"
      ]
    },
    {
      "name": "Resonance",
      "artist": "T.M.Revolution",
      "audio": {
        "itunesId": 1536316539,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/eb/6e/de/eb6ede5e-821a-796a-bda5-af8caace66ea/mzaf_18057331422771165630.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/bd/d3/bf/bdd3bfe1-a282-5060-8c7b-6e8100395739/jacket_ESXX01392B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Soul Eater"
      ]
    },
    {
      "name": "Hero's Come Back!!",
      "artist": "Nobodyknows+",
      "audio": {
        "itunesId": 1536898529,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fc/49/52/fc49528e-30fe-606f-c665-39219a7ef355/mzaf_15121485042338500956.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ec/93/17/ec93175d-db47-e816-37f4-98bdd4900b27/jacket_MHXX00820B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Naruto Shippuden",
        "Naruto"
      ]
    },
    {
      "name": "Zankyosanka",
      "artist": "Aimer",
      "audio": {
        "itunesId": 1594814706,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e7/65/bc/e765bc4b-7710-5c13-c35d-8cd30d7bcacd/mzaf_5473058310448658183.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c9/40/9e/c9409e84-c0ea-c389-3be3-2343ec3dfb3b/4547366539806.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Zankyou Sanka",
        "残響散歌",
        "Demon Slayer",
        "Kimetsu no Yaiba",
        "Demon Slayer Entertainment District Arc"
      ]
    },
    {
      "name": "Idol",
      "artist": "YOASOBI",
      "audio": {
        "itunesId": 1679278167,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/db/16/f0db16be-457e-f10f-98b6-f30b11de34e4/mzaf_5189430943078523093.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/3a/17/eb/3a17eb30-eacb-82eb-51df-d1321dbb55bc/197188492205.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "アイドル",
        "Oshi no Ko"
      ]
    },
    {
      "name": "Aoi Shiori",
      "artist": "Galileo Galilei",
      "audio": {
        "itunesId": 1537241579,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cc/48/a4/cc48a4da-820d-ccf1-c2f1-2c3d59f4fafc/mzaf_11652971498901730772.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b9/48/81/b948819f-4dcf-f8f5-bee1-954c4cebc6b6/jacket_SECL00975B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "青い栞",
        "Anohana",
        "Ano Hi Mita Hana no Namae wo Bokutachi wa Mada Shiranai"
      ]
    },
    {
      "name": "Haruka Kanata",
      "artist": "Asian Kung-Fu Generation",
      "audio": {
        "itunesId": 1536394884,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/43/de/ff/43deffe5-2364-7450-f3cc-f4e88fa55a3c/mzaf_11108385612711234952.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/48/96/3e/48963e5a-75d7-7a8b-132c-233f26ebd70d/jacket_KSCL01917B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Naruto"
      ]
    },
    {
      "name": "Rewrite",
      "artist": "Asian Kung-Fu Generation",
      "audio": {
        "itunesId": 1536363700,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/02/35/fe/0235fe0d-6a04-0f04-6d54-b42e16676832/mzaf_17200883378857964090.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/69/3b/ec/693bec5e-bfb9-7d6f-a619-1565d6357c6e/jacket_KSCL00696B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Fullmetal Alchemist",
        "FMA"
      ]
    },
    {
      "name": "Go!!!",
      "artist": "FLOW",
      "audio": {
        "itunesId": 1536366366,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/51/ed/e4/51ede490-f86e-bf17-3c72-40f8c45a6f04/mzaf_16931722184959513797.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/92/24/51/922451bf-0857-3fc3-d5fe-ac3107fcc076/jacket_KSCL00918B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Naruto"
      ]
    },
    {
      "name": "Sign",
      "artist": "FLOW",
      "audio": {
        "itunesId": 1536474654,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/24/c8/93/24c89307-77b9-49ae-d703-cd6bb6b5cc4c/mzaf_16738229274062920705.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6c/1d/e6/6c1de681-d7fa-a93b-f347-643340afd588/jacket_KSXX00341B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Naruto Shippuden",
        "Naruto"
      ]
    },
    {
      "name": "Mixed Nuts",
      "artist": "OFFICIAL HIGE DANDISM",
      "audio": {
        "itunesId": 1628261505,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/35/38/dc/3538dccf-fb77-6a1a-af9f-198aef790aba/mzaf_4391440222308549528.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/53/5a/c7/535ac721-ead3-a0c4-036e-6574a4a260d1/PCCA_06138_A.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Spy x Family",
        "Spy Family"
      ]
    },
    {
      "name": "Eternal Blaze",
      "artist": "Nana Mizuki",
      "audio": {
        "itunesId": 377372894,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a5/bc/4e/a5bc4e66-c9ff-ce4d-c03d-eb05031e16ff/mzaf_5370999735708764968.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/e1/74/f1/mzi.orrkawjt.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Magical Girl Lyrical Nanoha A's",
        "Mahou Shoujo Lyrical Nanoha A's",
        "Nanoha A's"
      ]
    },
    {
      "name": "Tori No Uta",
      "artist": "Lia & VISUAL ARTS / Key",
      "audio": {
        "itunesId": 818439887,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/65/1c/36651c60-0eb6-3489-8d72-8ccba5bcf01f/mzaf_12271791617302288749.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/e4/69/aa/e469aafe-5d04-469f-7bd3-cb7853b28dbb/4933032002475_cover.png/100x100bb.jpg"
      },
      "alternatives": [
        "Air"
      ]
    },
    {
      "name": "Uninstall",
      "artist": "Chiaki Ishikawa",
      "audio": {
        "itunesId": 256502499,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/06/93/54/069354df-9c76-3d82-df28-7f0a31817bab/mzaf_10335218080952430096.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f5/98/ab/f598ab0c-4ce1-c771-051e-05b076b5dcf5/mzi.etxvremi.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Bokurano"
      ]
    },
    {
      "name": "Paradise Lost",
      "artist": "Minori Chihara",
      "audio": {
        "itunesId": 1486805739,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/29/aa/04/29aa0497-f712-0054-758d-f4a1ddc4a790/mzaf_253342303231540172.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/a9/f8/83/a9f883f0-90f0-ebeb-6ec8-b8d8f8c78b92/018596_J.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Ga-Rei: Zero",
        "Ga Rei Zero"
      ]
    },
    {
      "name": "Over Soul",
      "artist": "Megumi Hayashibara",
      "audio": {
        "itunesId": 337909373,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/10/8b/26/108b26e3-e0a2-0881-0aef-e0014e833cf3/mzaf_8244871464526470629.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/17/8b/5a/mzi.phzzorvf.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Shaman King"
      ]
    },
    {
      "name": "Triangler",
      "artist": "Maaya Sakamoto",
      "audio": {
        "itunesId": 279866316,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/dc/b8/acdcb8db-3459-4024-5df1-1c3cd5726209/mzaf_9030258990633035522.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features/a8/b4/ed/dj.ulwcyato.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Macross Frontier",
        "Macross F"
      ]
    },
    {
      "name": "Sousei No Aquarion",
      "artist": "AKINO",
      "audio": {
        "itunesId": 208382235,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e6/f6/eb/e6f6eb8e-7b2d-0d10-80cc-0c675b68bcbd/mzaf_10416302743113305033.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/85/49/08/mzi.effwfupa.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Genesis of Aquarion",
        "Aquarion"
      ]
    },
    {
      "name": "冒険でしょでしょ?",
      "artist": "Hirano Aya",
      "audio": {
        "itunesId": 1540039185,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/74/a0/1a/74a01aca-925e-e26e-5d18-343374b6a28e/mzaf_9564358571742668934.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/df/21/1a/df211ac2-ce86-d921-b06c-1c14b84dbf94/092705_J.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Bouken Desho Desho?",
        "Boken Desho Desho",
        "The Melancholy of Haruhi Suzumiya",
        "Suzumiya Haruhi no Yuuutsu",
        "Haruhi Suzumiya"
      ]
    },
    {
      "name": "Kouga Ninpouchou",
      "artist": "Onmyo-za",
      "audio": {
        "itunesId": 768540911,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dc/cc/e0/dccce023-ef16-8118-e520-9067e60770f3/mzaf_3958511882561102828.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/a7/d9/06/a7d906f1-1908-92b4-d670-61c5a41f6d73/KICS-1182-1400.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Basilisk",
        "Basilisk: Kouga Ninpou Chou"
      ]
    },
    {
      "name": "only my railgun",
      "artist": "fripSide",
      "audio": {
        "itunesId": 1804662307,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/71/01/a871014e-1a96-04e2-a266-6110c5433442/mzaf_12145813074280637298.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1b/f7/6a/1bf76a2d-9975-0698-716f-a043dca48117/5021732653710.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "A Certain Scientific Railgun",
        "Toaru Kagaku no Railgun",
        "Railgun"
      ]
    },
    {
      "name": "Musouka",
      "artist": "Suara",
      "audio": {
        "itunesId": 980996714,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/13/0b/45130b47-26c6-f2ce-ee1e-fed1b8a6d1c7/mzaf_8228672425143035862.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ef/d1/cd/efd1cd87-01cc-ff89-4151-fdd0bc8ff5fa/dj.xbjykwwi.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Utawarerumono"
      ]
    },
    {
      "name": "Cagayake!GIRLS",
      "artist": "桜高軽音部 [平沢唯・秋山澪・田井中律・琴吹紬(CV:豊崎愛生、日笠陽子、佐藤聡美、寿美菜子)]",
      "audio": {
        "itunesId": 311578992,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/fb/61/9afb61f8-53c6-85e7-98b4-5b4860d448ed/mzaf_14500538825935710941.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features114/v4/b1/6c/10/b16c10e0-6c00-08d0-2cb6-d8501c620033/dj.dixpyssl.png/100x100bb.jpg"
      },
      "alternatives": [
        "Cagayake Girls",
        "K-On!",
        "K-On",
        "K On"
      ]
    },
    {
      "name": "Akeboshi",
      "artist": "LiSA",
      "audio": {
        "itunesId": 1592056443,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/c6/51/3ac65125-dd05-5ab4-aa0a-2d1b30e23d4b/mzaf_5478634500199651816.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/44/c0/25/44c025f8-e6d6-a19c-631d-d6cfce635688/4547366537567.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Demon Slayer",
        "Kimetsu no Yaiba",
        "Demon Slayer Mugen Train Arc"
      ]
    },
    {
      "name": "Cry Baby",
      "artist": "OFFICIAL HIGE DANDISM",
      "audio": {
        "itunesId": 1563683060,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/fb/b9/3bfbb919-71d2-7358-a0c8-f39b6381a442/mzaf_8987359075267074414.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e5/06/f2/e506f2a5-ebde-dd12-b347-7cf322d40644/PCSP_03508_A.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Tokyo Revengers"
      ]
    },
    {
      "name": "Monster",
      "artist": "YOASOBI",
      "audio": {
        "itunesId": 1544083979,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ed/35/8f/ed358f20-baf2-7b27-d1e5-eeb9fa4f4498/mzaf_2838285223197932486.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9e/ab/2c/9eab2c24-8289-1bd7-548d-e6b871fcf169/195497732630.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Kaibutsu",
        "怪物",
        "Beastars"
      ]
    },
    {
      "name": "This game",
      "artist": "Konomi Suzuki",
      "audio": {
        "itunesId": 877491568,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/90/06/1c/90061c23-1fa9-b244-95d7-35c42de53456/mzaf_4240243445410294734.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8a/bb/88/8abb88f7-a639-7bdf-b52c-278d99de86ea/NGNL-OP_CD.png/100x100bb.jpg"
      },
      "alternatives": [
        "No Game No Life",
        "NGNL"
      ]
    },
    {
      "name": "Love Dramatic (feat. Rikka Ihara)",
      "artist": "Masayuki Suzuki",
      "audio": {
        "itunesId": 1538135701,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/f1/2e/3ff12e80-6bd9-5aa1-7feb-ea8d1a05cc50/mzaf_560072913551917618.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/3d/ec/54/3dec544c-ae4b-66f7-3d45-1debd544b80f/jacket_ESCL05204B00Z_550.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Love Dramatic",
        "Kaguya-sama: Love Is War",
        "Kaguya-sama Love Is War",
        "Kaguya-sama",
        "Love Is War",
        "Kaguya-sama wa Kokurasetai"
      ]
    }
  ]
};

const WorkbookMusicCategory1: CategoryMetadata = {
  "name": "Disney Channel Hits",
  "folder": "disney-channel-hits",
  "examples": [
    {
      "name": "One and the Same (From \"Princess Protection Program\")",
      "artist": "Selena Gomez & Demi Lovato",
      "audio": {
        "itunesId": 1452853012,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/58/de/1d/58de1d64-5eec-b0d7-d653-ff0acc9ee261/mzaf_7742083815169403427.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/cd/d5/54cdd5e9-fd0a-5522-73af-1daf1f51d272/09BVMIM00330.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "One and the Same - From \"Princess Protection Program\"",
        "One and the Same"
      ]
    },
    {
      "name": "The Best of Both Worlds",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1440778789,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/16/94/b61694df-5f45-954a-714e-9b13d70516ac/mzaf_714990184343669891.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e9/37/84/e937849d-fe5d-e5a2-dbf8-83b78e09dedf/06PNDIM00969.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hoedown Throwdown",
      "artist": "Miley Cyrus",
      "audio": {
        "itunesId": 1440632848,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/52/33/dc/5233dc99-d1cf-dada-0f92-47e0e0c55b50/mzaf_6882862479804130262.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/23/42/0a/23420a7b-6fe0-9a8b-a740-c8e1ff6db2a7/09PNDIM00900.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "This Is Me",
      "artist": "Demi Lovato & Joe Jonas",
      "audio": {
        "itunesId": 1440620322,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/24/ab/87/24ab8776-2bee-3167-2cfa-110868460922/mzaf_16671816557857488176.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/45/57/83455701-b930-9d77-53f5-7b532e76a126/08PNDIM01675.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Can't Stop Singing (From \"Teen Beach Movie\"/Soundtrack Version)",
      "artist": "Brady & Maia Mitchell",
      "audio": {
        "itunesId": 1440635430,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/e9/47/d0e9470a-4ca2-c87d-2158-c9aa0d47167e/mzaf_16029390639207118519.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/28/99/ed/2899edf1-e851-ce5d-9adb-5453e205efc6/13DMGIM03923.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Can't Stop Singing - From \"Teen Beach Movie\"/Soundtrack Version",
        "Can't Stop Singing"
      ]
    },
    {
      "name": "Better in Stereo",
      "artist": "Cast - Liv and Maddie",
      "audio": {
        "itunesId": 1440633398,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f3/23/c6/f323c6c3-d6b7-e8e3-1b63-bbf368486f00/mzaf_3688904250596410138.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/91/79/e5/9179e563-1fbf-2cdb-7890-ab0894b54f7d/00050087322519.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Better in Stereo - Theme Song Version"
      ]
    },
    {
      "name": "Nobody's Perfect",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1463096345,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/bb/f8/a5bbf816-7b1c-a848-5fd2-2f1bfb361814/mzaf_2932955041500987432.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/81/07/44/810744c9-d87c-a92f-830d-77073b601904/19UMGIM38986.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Wouldn't Change a Thing",
      "artist": "Joe Jonas, Demi Lovato & Disney",
      "audio": {
        "itunesId": 1440622757,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ea/10/3d/ea103de5-d3fe-bd02-1a49-5c1a2c22d546/mzaf_4182259827162846725.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/8f/d6/1a8fd6fb-9430-07b5-872f-fa29747bfd18/00050087163228.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Wouldn't Change a Thing - From \"Camp Rock 2: The Final Jam\""
      ]
    },
    {
      "name": "What Dreams Are Made Of",
      "artist": "Hilary Duff",
      "audio": {
        "itunesId": 1569241456,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7b/37/3b/7b373bd0-cd1c-07a1-3edf-32c72be3153d/mzaf_1125791891055784077.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c9/67/a1/c967a1c6-27c4-4c9f-a516-fbed2ce84a93/21UMGIM45003.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ordinary Girl",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1440618684,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/55/73/86/55738696-9b83-7eba-04e3-b1e59b258354/mzaf_15275126776678827600.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/47/be/5c/47be5cce-134d-8833-48fa-aa96d9953905/00050087170301.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Upside Down",
      "artist": "Austin Moon",
      "audio": {
        "itunesId": 1440642844,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/07/5b/a1/075ba143-bcac-aecd-95ea-3cf328d086a3/mzaf_1254355500776898626.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/79/3b/b6/793bb613-30a5-692d-76ae-af78815c240b/00050087299422.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "It's Goin' Down",
      "artist": "Dove Cameron, Sofia Carson, Cameron Boyce, Booboo Stewart, China Anne McClain, Mitchell Hope, Thomas Doherty & Dylan Playfair",
      "audio": {
        "itunesId": 1440798411,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/30/cb/3f/30cb3fe5-a4bf-df67-83a4-88db9352a4b2/mzaf_244124509263847466.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/c3/55/d8/c355d8ca-1b56-e758-7fc2-f27707d8e9cc/00050087368944.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "If Only",
      "artist": "Dove Cameron",
      "audio": {
        "itunesId": 1440633802,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/32/14/c432142b-715e-dc37-8bf6-0a8fed5931bc/mzaf_4669463866753020234.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d4/06/31/d40631dc-ed31-2cd7-aaaf-1ba24f06d7d5/00050087328412.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Someday",
      "artist": "Milo Manheim & Meg Donnelly",
      "audio": {
        "itunesId": 1440739135,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d0/fe/5e/d0fe5eba-9bb5-f091-5e12-6f426724acd1/mzaf_8554605495945542328.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a3/8f/13/a38f13c6-fe61-19cd-14cc-d56ee90914cf/00050087384371.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bamm",
      "artist": "Milo Manheim, Meg Donnelly & Kylee Russell",
      "audio": {
        "itunesId": 1440739137,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/7e/55/0e7e55ca-85e6-05f3-0eb7-643f8104c236/mzaf_18075852401050536796.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a3/8f/13/a38f13c6-fe61-19cd-14cc-d56ee90914cf/00050087384371.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "What Time Is It",
      "artist": "Zac Efron, Vanessa Hudgens, Lucas Grabeel, Corbin Bleu, Ashley Tisdale & Monique Coleman",
      "audio": {
        "itunesId": 1440769149,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/22/8f/2e228ff2-9ea7-84c8-19c9-849253d9b862/mzaf_13575158184639627716.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/fb/4c/0efb4cd8-02e1-ec02-4921-ebd053b737be/09BVMIM00784.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Alien Invasion",
      "artist": "ZOMBIES – Cast",
      "audio": {
        "itunesId": 1633145269,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/9c/aa/229caa28-d304-ba2a-341f-9e28bde9e025/mzaf_5115252096094963443.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/cf/62/37/cf6237f5-0954-25c0-4751-8bc136abf5a5/22UMGIM71564.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Alien Invasion - From \"ZOMBIES 3\""
      ]
    },
    {
      "name": "It's On",
      "artist": "Demi Lovato, Disney, Meaghan Martin, Jordan Francis, Alyson Stoner, Matthew \"Mdot\" Finley & Roshon Fegan",
      "audio": {
        "itunesId": 1440622753,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/39/95/e4/3995e4c4-1f73-5266-8ac7-2f65f32f0ea4/mzaf_13213175163588790042.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/8f/d6/1a8fd6fb-9430-07b5-872f-fa29747bfd18/00050087163228.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "It's On - From \"Camp Rock 2: The Final Jam\""
      ]
    },
    {
      "name": "Guardian Angel",
      "artist": "Coco Jones & Tyler James Williams",
      "audio": {
        "itunesId": 1440652464,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dd/ca/38/ddca38d4-7468-9fa5-0cd8-c73f5d289157/mzaf_11703698640214562721.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/33/f1/f0/33f1f0a7-0f12-9b56-2564-4cf95f575da4/00050087280154.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "You'll Always Find Your Way Back Home",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1440632719,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/60/2b/b2602b2d-8a15-bcca-c7e6-46c3ec0bf621/mzaf_5369667903646822243.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/23/42/0a/23420a7b-6fe0-9a8b-a740-c8e1ff6db2a7/09PNDIM00900.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Best Summer Ever (From \"Teen Beach 2\"/Soundtrack Version)",
      "artist": "Maia Mitchell, Garrett Clayton, Grace Phipps, John DeLuca, Jordan Fisher, Chrissie Fit & Brady",
      "audio": {
        "itunesId": 1570497519,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a8/9d/5c/a89d5c91-b614-b507-1754-1f63808e8dcb/mzaf_3563762699212237695.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3a/43/5c/3a435c85-dc53-91f3-b8d4-9dac7aae15d1/21UMGIM89979.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Best Summer Ever"
      ]
    },
    {
      "name": "Somebody",
      "artist": "Bridgit Mendler",
      "audio": {
        "itunesId": 1440650460,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/00/ce/08/00ce08f4-8ad6-12d6-334c-0755fd854f86/mzaf_4909065321725732573.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d5/12/ee/d512ee59-a017-97db-6530-858c2a7dda36/11DMGIM02227.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gotta Find You (From \"Camp Rock\"/Soundtrack Version)",
      "artist": "Joe Jonas",
      "audio": {
        "itunesId": 1440620228,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c9/7c/37/c97c374f-5161-0fbb-a76a-c8400ee14798/mzaf_14611494185747792125.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/45/57/83455701-b930-9d77-53f5-7b532e76a126/08PNDIM01675.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Gotta Find You - From \"Camp Rock\"/Soundtrack Version",
        "Gotta Find You"
      ]
    },
    {
      "name": "Count Me In",
      "artist": "Cast - Liv and Maddie",
      "audio": {
        "itunesId": 1440633377,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/4c/de/554cdede-2b9b-1a86-edf8-4baff32e53a0/mzaf_2057330421594569701.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/91/79/e5/9179e563-1fbf-2cdb-7890-ab0894b54f7d/00050087322519.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Space Between",
      "artist": "Dove Cameron & Sofia Carson",
      "audio": {
        "itunesId": 1440798402,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/05/8a/72058ab3-31e6-40ef-8231-dae353e3f185/mzaf_16565611503602946128.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/c3/55/d8/c355d8ca-1b56-e758-7fc2-f27707d8e9cc/00050087368944.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Climb",
      "artist": "Miley Cyrus",
      "audio": {
        "itunesId": 1446859743,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/48/da/d5/48dad543-bcac-afc4-9d84-c819aadd6883/mzaf_7864182891868317516.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f2/b7/f9/f2b7f9c3-f0ea-0109-af22-91d1bf635fec/11DMGIM03002.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Start of Something New",
      "artist": "Troy & Gabriella",
      "audio": {
        "itunesId": 1440746460,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/69/be/c0/69bec01a-5d4b-510a-918f-c1d04e4c02f6/mzaf_1800067762117932147.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/12/92/8a/12928ad9-c140-3cf4-3f48-1ed6300fbf95/09BVMIM00576.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gotta Go My Own Way",
      "artist": "Zac Efron & Vanessa Hudgens",
      "audio": {
        "itunesId": 1440769722,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0c/fe/a2/0cfea2ea-41ce-6533-5d7c-b2ad64148bd0/mzaf_2355969057330564972.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/fb/4c/0efb4cd8-02e1-ec02-4921-ebd053b737be/09BVMIM00784.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Play My Music",
      "artist": "Jonas Brothers",
      "audio": {
        "itunesId": 1440620227,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a9/72/71/a972717e-02a9-57d1-3734-f41372d1186a/mzaf_13236601261571697699.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/45/57/83455701-b930-9d77-53f5-7b532e76a126/08PNDIM01675.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Breaking Free (From \"High School Musical\")",
      "artist": "The Cast of High School Musical",
      "audio": {
        "itunesId": 451349218,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/3d/8e/ed/3d8eed29-e3f5-88b5-b975-895d7fca7eb2/mzaf_17710443835408835882.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/8d/14/14/mzi.eqjtoegm.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Breaking Free"
      ]
    },
    {
      "name": "Stick to the Status Quo",
      "artist": "The Cast of High School Musical",
      "audio": {
        "itunesId": 1440747162,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/96/5e/31/965e3170-107b-3576-8eb5-18e813e5333a/mzaf_11602986987099958855.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/12/92/8a/12928ad9-c140-3cf4-3f48-1ed6300fbf95/09BVMIM00576.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Can I Have This Dance",
      "artist": "The Cast of High School Musical, Vanessa Hudgens & Zac Efron",
      "audio": {
        "itunesId": 1440809636,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/65/ee/6c/65ee6c85-0971-3e4e-8ed7-2a0dd349737e/mzaf_13628521169496484881.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/81/f8/22/81f82208-d7aa-78a9-7266-1fc96ff486c4/08PNDIM04725.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "I Want It All",
      "artist": "The Cast of High School Musical, Ashley Tisdale & Lucas Grabeel",
      "audio": {
        "itunesId": 1525306315,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/42/f0/60/42f06064-8333-4d4b-c855-12e4a514eae1/mzaf_6455231257109459607.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f2/a2/5d/f2a25d03-97b2-4488-b8bf-46f0866f7607/20UMGIM60507.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Who Said",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1440778799,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/26/c0/b0/26c0b0bb-16ee-03cb-6d0d-b2dad1f00580/mzaf_7044905044855386963.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e9/37/84/e937849d-fe5d-e5a2-dbf8-83b78e09dedf/06PNDIM00969.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rock Star",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1549934935,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0b/e5/9c/0be59cca-bd84-8a5b-b40a-035b6389cd67/mzaf_4388358657769080475.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/49/e5/7a/49e57aeb-00bc-ce15-155a-b0cdacfd282a/21UMGIM04583.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "He Could Be the One",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1467921718,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/08/52/27/08522746-63e3-e1bb-8c64-a705b4cfc72e/mzaf_1175783805426372571.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fc/75/cd/fc75cd82-a469-6a53-55fb-f4cb246b4e65/09BVMIM00520.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Life's What You Make It",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1549934945,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/c3/38/98c338d9-0521-a77b-94de-2cb1fc132d6e/mzaf_2570185961217439942.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/49/e5/7a/49e57aeb-00bc-ce15-155a-b0cdacfd282a/21UMGIM04583.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Let's Get Crazy",
      "artist": "Hannah Montana",
      "audio": {
        "itunesId": 1440632831,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b0/b0/cd/b0b0cdd6-6f48-e9c0-d6d8-fe534bf982f9/mzaf_16391898720856184145.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/23/42/0a/23420a7b-6fe0-9a8b-a740-c8e1ff6db2a7/09PNDIM00900.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Surf Crazy (From \"Teen Beach Movie\"/Soundtrack Version)",
      "artist": "Spencer Lee, Keely Hawkes & Teen Beach Movie Cast",
      "audio": {
        "itunesId": 1440635423,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ea/66/6d/ea666d01-7d15-254d-fcf0-8926901b5dac/mzaf_15266296065060086014.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/28/99/ed/2899edf1-e851-ce5d-9adb-5453e205efc6/13DMGIM03923.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Surf Crazy"
      ]
    },
    {
      "name": "Falling for Ya (From \"Teen Beach Movie\"/Soundtrack Version)",
      "artist": "Grace Phipps",
      "audio": {
        "itunesId": 1440635425,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/00/3b/d0003b98-f61d-ac2b-a62c-f6050992f5f7/mzaf_6131824710641403556.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/28/99/ed/2899edf1-e851-ce5d-9adb-5453e205efc6/13DMGIM03923.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Falling for Ya"
      ]
    },
    {
      "name": "What's My Name",
      "artist": "China Anne McClain, Thomas Doherty & Dylan Playfair",
      "audio": {
        "itunesId": 1440798259,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b5/76/a8/b576a8f0-b1ce-54c7-6ead-cb4023a2f519/mzaf_6308617997329712326.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/c3/55/d8/c355d8ca-1b56-e758-7fc2-f27707d8e9cc/00050087368944.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Queen of Mean",
      "artist": "Sarah Jeffery",
      "audio": {
        "itunesId": 1465832869,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fa/bb/1b/fabb1b6c-ce8a-7b3b-c21c-0eee26803ee9/mzaf_8949371131566896614.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5d/f7/3b/5df73b09-6b51-449d-beef-255bb8ac41e6/19UMGIM47919.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "She's So Gone",
      "artist": "Naomi Scott",
      "audio": {
        "itunesId": 1440650781,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c2/f7/86/c2f786cb-3ede-1045-bc65-1353a64ac842/mzaf_5898501291950198731.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d5/12/ee/d512ee59-a017-97db-6530-858c2a7dda36/11DMGIM02227.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Determinate",
      "artist": "Adam Hicks, Bridgit Mendler, Naomi Scott & Hayley Kiyoko",
      "audio": {
        "itunesId": 1440650465,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/da/e5/b2dae50f-de9d-6188-87c3-42b3f281b2da/mzaf_8557366683174756616.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d5/12/ee/d512ee59-a017-97db-6530-858c2a7dda36/11DMGIM02227.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ways to Be Wicked",
      "artist": "Dove Cameron, Sofia Carson, Cameron Boyce & Booboo Stewart",
      "audio": {
        "itunesId": 1440798143,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/00/5a/5a005a53-d7b1-9561-0bf8-c11f70005c23/mzaf_7303997798203604845.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/c3/55/d8/c355d8ca-1b56-e758-7fc2-f27707d8e9cc/00050087368944.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hero",
      "artist": "Sterling Knight & Stubby",
      "audio": {
        "itunesId": 1440624407,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/b6/cd/fdb6cd39-7eb7-b6c5-b9f3-beec51d60d26/mzaf_10263108543262854145.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c6/d0/4c/c6d04c65-d3de-7e03-dd1d-c38dc75804d6/00050087159207.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rotten to the Core",
      "artist": "Dove Cameron, Cameron Boyce, Booboo Stewart & Sofia Carson",
      "audio": {
        "itunesId": 1440633219,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/29/9a/5b299a6f-9cc9-0532-ba6c-3401fc139c48/mzaf_10532591544538737029.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d4/06/31/d40631dc-ed31-2cd7-aaaf-1ba24f06d7d5/00050087328412.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "My Destiny (From \"Liv and Maddie: Cali Style\")",
      "artist": "Cast - Liv and Maddie",
      "audio": {
        "itunesId": 1445279880,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/cc/19/d9/cc19d9f3-f3f7-966f-9c35-a011d0ef6ed6/mzaf_9292103804402345524.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/a2/aa/91/a2aa91df-87b5-c270-25c7-3d60dfde87c2/00050087364649.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "My Destiny"
      ]
    },
    {
      "name": "Wind in My Hair (From \"Tangled: Before Ever After\")",
      "artist": "Rapunzel",
      "audio": {
        "itunesId": 1444891162,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/93/4d/4a934dd5-d143-296a-0309-4e09f8498b1c/mzaf_290578785402000453.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ab/c5/b9/abc5b9e3-47e2-ad9a-87f4-9078993ccef2/00050087362386.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Wind in My Hair"
      ]
    },
    {
      "name": "We Rock",
      "artist": "Cast of Camp Rock",
      "audio": {
        "itunesId": 1440620216,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/19/b6/c9/19b6c903-cb99-a6f4-237a-f1a0fc093a57/mzaf_16709116048935495932.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/45/57/83455701-b930-9d77-53f5-7b532e76a126/08PNDIM01675.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "We Got the Beat",
      "artist": "Debby Ryan",
      "audio": {
        "itunesId": 1443509982,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/da/8f/ee/da8feeb0-2a6a-d24b-7c77-50e2e8b22cbe/mzaf_8185565289195782880.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/e4/b0/20/e4b0208a-bda0-b20e-b5ef-bc709eaa222b/00793018333931.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Had Me @ Hello (From \"Girl vs. Monster\")",
      "artist": "Olivia Holt",
      "audio": {
        "itunesId": 1443545645,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a9/f4/20/a9f42097-bcec-c803-450b-b705fda1ba47/mzaf_13923148601043573572.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0b/b2/ef/0bb2efe2-7288-22b3-5c42-ba345b6e008b/00050087285821.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Had Me @ Hello"
      ]
    },
    {
      "name": "Moment of Truth",
      "artist": "Brandon Mychal Smith & Tyler James Williams",
      "audio": {
        "itunesId": 1440652477,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6e/33/da/6e33da5c-70ab-0dd7-cb91-d3f4defc8acc/mzaf_8693630879593380846.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/33/f1/f0/33f1f0a7-0f12-9b56-2564-4cf95f575da4/00050087280154.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Step Up",
      "artist": "The Cheetah Girls",
      "audio": {
        "itunesId": 1452858601,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/98/9a/c4989ac3-22ca-f9ba-81a2-30eed5fa8de9/mzaf_10651971439229360466.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/31/3b/4d/313b4dc3-7df5-5025-a267-452cbe8839d0/00050086166664.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Can't Back Down",
      "artist": "Demi Lovato, Alyson Stoner, Disney & Anna Maria Perez de Taglé",
      "audio": {
        "itunesId": 1440622509,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/83/8a/c5/838ac5b6-22ed-1a69-8175-81d90f5655a7/mzaf_9826732639114878344.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/8f/d6/1a8fd6fb-9430-07b5-872f-fa29747bfd18/00050087163228.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gonna Shine",
      "artist": "Ashley Tisdale",
      "audio": {
        "itunesId": 1445889264,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fa/08/e6/fa08e66c-e5e2-32b8-3ca9-26fb2e0beae7/mzaf_14520851201739829663.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/9f/6f/2e/9f6f2eeb-a570-b27f-bb92-1f09f50fd358/00050087239626.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dance Me If You Can",
      "artist": "The Cheetah Girls",
      "audio": {
        "itunesId": 1452853939,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/48/7f/1d/487f1dcd-c08d-8ca7-5e79-44a6cbd70218/mzaf_12606314069842067102.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/cd/d5/54cdd5e9-fd0a-5522-73af-1daf1f51d272/09BVMIM00330.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "That's How We Do",
      "artist": "Brady, Maia Mitchell, Garrett Clayton, Grace Phipps, John DeLuca & Jordan Fisher",
      "audio": {
        "itunesId": 1440780001,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8d/c7/b0/8dc7b036-545e-6c1d-a471-ad2adfef8329/mzaf_8209784638674113827.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/46/66/ad/4666ad6e-8351-99fc-5dc3-2ed55f600ed9/15DMGIM06203.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "We're All In This Together",
      "artist": "The Cast of High School Musical",
      "audio": {
        "itunesId": 1440747354,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/33/3d/92333d11-2bba-73f6-dd44-00b212383f49/mzaf_10569254239801247025.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/12/92/8a/12928ad9-c140-3cf4-3f48-1ed6300fbf95/09BVMIM00576.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fabulous",
      "artist": "Sharpay & Lucas Grabeel",
      "audio": {
        "itunesId": 1440769323,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/a4/a6/73a4a666-13f0-c553-74cd-38d0a2ac78c6/mzaf_11766186773571004954.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/fb/4c/0efb4cd8-02e1-ec02-4921-ebd053b737be/09BVMIM00784.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WorkbookMusicCategory2: CategoryMetadata = {
  "name": "Wedding Songs",
  "folder": "wedding-songs",
  "examples": [
    {
      "name": "You Are My Everything (feat. Red)",
      "artist": "Glenn Fredly",
      "audio": {
        "itunesId": 326501550,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/64/af/54/64af5425-8fe4-6698-5cf7-990423825e91/mzaf_14428365743910960370.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/bf/7a/d0/mzi.rhqnkomn.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "You Are My Everything"
      ]
    },
    {
      "name": "Kisah Romantis",
      "artist": "Glenn Fredly",
      "audio": {
        "itunesId": 326501562,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/b5/02/fdb50295-518b-4b51-0823-8adf228d2fc4/mzaf_4711945588420401988.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/bf/7a/d0/mzi.rhqnkomn.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lebih Indah",
      "artist": "Adera",
      "audio": {
        "itunesId": 1137776154,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/84/3a/4f/843a4ff5-71f3-4b1e-4991-57f9f386fa3c/mzaf_13742297887155804063.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music20/v4/f2/ad/d9/f2add97d-9b26-c88b-1eea-9f17edb4c222/artwork.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pilihanku",
      "artist": "MALIQ & D'Essentials",
      "audio": {
        "itunesId": 385067061,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c8/ab/96/c8ab967e-8037-cbb2-80a5-94e24f333030/mzaf_9482539451496278281.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6c/e5/68/6ce5689f-04a6-d482-7fca-5509c41b962c/085365709805.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mine (feat. Ben Sihombing)",
      "artist": "Petra Sihombing",
      "audio": {
        "itunesId": 926330968,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/dc/94/88/dc948832-a63c-368a-cedc-8751b44da8b1/mzaf_3778306849213979041.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/f6/27/eb/f627eb20-3b67-b0db-d171-eb6348e685cd/cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Mine"
      ]
    },
    {
      "name": "Sayap Pelindungmu",
      "artist": "TheOvertunes",
      "audio": {
        "itunesId": 997916831,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/e9/bd/c0e9bd0d-c55a-5483-09e9-46a675153943/mzaf_737789462528981682.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c5/7c/2c/c57c2c33-85b9-ec78-71ac-6d88cc381bf8/886444932226.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Janji Suci",
      "artist": "Yovie & Nuno",
      "audio": {
        "itunesId": 307679182,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4b/85/88/4b8588a3-d076-85ef-caae-42fdfbff2ac9/mzaf_6402758454528834079.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c8/3c/bd/c83cbdc5-21d2-4440-1d92-95b3d8aa2419/mzi.qjqxjphw.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sempurna",
      "artist": "Andra And The Backbone",
      "audio": {
        "itunesId": 1566337654,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/63/ef/0c/63ef0c27-1d16-717a-b8c7-cd0522fe8b8f/mzaf_2266158215694571598.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/77/76/9f/77769f6a-bdba-09ee-2d22-ba89fdc19010/190296746949.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kesempurnaan Cinta",
      "artist": "Rizky Febian",
      "audio": {
        "itunesId": 1675044621,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c0/83/80/c08380ad-b81e-c4d9-c777-a8c0121f15ef/mzaf_46651373256592038.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/fd/e8/36/fde836bf-ebe3-0b92-e31c-0f89867cff22/23UMGIM15041.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "1000 Tahun Lamanya",
      "artist": "Tulus",
      "audio": {
        "itunesId": 1496913224,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/cf/0d/38cf0d9f-1242-22f3-deef-945af260cc8d/mzaf_18429574581879752322.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/07/86/e8/0786e831-263b-53e9-591a-6c87269fd5c8/cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Seribu Tahun Lamanya"
      ]
    },
    {
      "name": "Cinta Luar Biasa",
      "artist": "Andmesh",
      "audio": {
        "itunesId": 1483031827,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ea/2e/af/ea2eafa1-80e6-6411-abef-b24cd55329de/mzaf_5221466587592102008.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/16/03/44/160344ed-9ce4-6338-8f8a-c88cb651f277/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Teman Hidup",
      "artist": "Tulus",
      "audio": {
        "itunesId": 918912463,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/37/fe/1437fee6-4206-1bfd-e2e9-85d26891dcda/mzaf_15883344025339937656.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/63/22/42/632242fa-4a88-ccde-fa08-d8688d492262/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kuyakin Cinta",
      "artist": "d'cinnamons",
      "audio": {
        "itunesId": 534867133,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/58/b0/dc/58b0dc80-fbdb-7175-a0f4-ad89c3c2839a/mzaf_1048337331221583083.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/62/96/d8/6296d8e4-738a-16fc-41a4-9bd1ce45150d/ost_selamanya_cinta_Cintapuccino.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Selamanya Cinta",
      "artist": "d'cinnamons",
      "audio": {
        "itunesId": 534867125,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/3e/c3/8f3ec3ab-f9ee-1d1a-4f67-ca763f83fbeb/mzaf_3351049990118772683.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/62/96/d8/6296d8e4-738a-16fc-41a4-9bd1ce45150d/ost_selamanya_cinta_Cintapuccino.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Anugerah Terindah Yang Pernah Kumiliki",
      "artist": "Sheila On 7",
      "audio": {
        "itunesId": 326500890,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b7/10/c1/b710c17d-0104-4d2d-77ff-5b071ea92687/mzaf_6773264212781017146.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/90/01/6d/mzi.ywjxtlbq.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Jadi Kekasihku Saja",
      "artist": "Keisya Levronka",
      "audio": {
        "itunesId": 1524429042,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/db/46/aa/db46aa6b-1f51-834c-6b1b-ff4f3deb8fbe/mzaf_292375098015519347.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1b/88/f3/1b88f3f0-ae2b-5ed9-975a-723c1421ee62/20UMGIM56337.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Love Is You",
      "artist": "Ten2Five",
      "audio": {
        "itunesId": 1566651508,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/8e/0f/4f/8e0f4f7d-9b5d-d2aa-44c3-0ce21b12e5b8/mzaf_15605230354525592287.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e8/4d/f0/e84df074-fa13-23c9-9560-14e422f387c2/190296748141.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kamu Yang Kutunggu",
      "artist": "Rossa & Afgan",
      "audio": {
        "itunesId": 1830150619,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f1/33/2f/f1332f16-96b0-e653-490a-2942669fb6a1/mzaf_14011217811833786509.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6e/a1/2f/6ea12f34-c584-b52c-8502-b67ee9c8eccb/25UM1IM02752.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Takkan Terganti",
      "artist": "Marcell",
      "audio": {
        "itunesId": 1173873991,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d0/6e/aa/d06eaa15-0b16-11e2-0901-438beae689a8/mzaf_10609775689578830889.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a6/3b/d6/a63bd6cc-0412-f4e5-cf53-a7d8140ab53a/3610155615638_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Karena Kucinta Kau",
      "artist": "Bunga Citra Lestari",
      "audio": {
        "itunesId": 658215411,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/21/f7/2b/21f72beb-a152-acf4-acb9-1c65582d86dd/mzaf_12608970593721985669.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/86/f4/2c/86f42c4b-ae9b-c57e-4c0b-5d54f782e04a/COVER_BCL.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tak Sebebas Merpati",
      "artist": "Kahitna",
      "audio": {
        "itunesId": 1753302657,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/95/ca/0b/95ca0b4d-b010-085e-e807-72e417e374a8/mzaf_13978773833569279143.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8c/5f/b3/8c5fb39b-83a6-def9-4c6a-f1c5896d4f7c/24UMGIM31023.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sampai Jadi Debu (Menampilkan Gardika Gigih)",
      "artist": "Banda Neira",
      "audio": {
        "itunesId": 1840643265,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a3/29/86/a32986ba-d6dc-5fd8-9286-a4607764fad4/mzaf_5631374958434762922.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9a/83/cd/9a83cd3e-f02f-4c0a-6f14-e369988de389/cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Sampai Jadi Debu"
      ]
    },
    {
      "name": "Akad",
      "artist": "Payung Teduh",
      "audio": {
        "itunesId": 1318701282,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/58/ca/c758caf3-1a5a-762e-e0b2-636ca49d3eb7/mzaf_1435112349642695334.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/6d/fa/28/6dfa28fc-4973-2319-a633-6193635ab8d7/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Duhai Sayang",
      "artist": "Yura Yunita",
      "audio": {
        "itunesId": 1539948699,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/0a/89/81/0a898148-f382-af20-2700-c25a92dc6d42/mzaf_14205497187914199287.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/47/66/cb/4766cb1f-7ff2-13c4-59d1-c90ef89a1b28/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "To the Bone",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 1787344772,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/19/12/af1912b2-b7c1-568b-2fd8-d90c4f0ea72b/mzaf_14825437684461051115.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/42/c7/f442c726-f2a1-c045-829e-45f33f2fe1d0/3615939061533.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Menikahimu",
      "artist": "Kahitna",
      "audio": {
        "itunesId": 1753914649,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0e/ba/96/0eba96c8-9faa-1c0d-232e-a8b95f1173f6/mzaf_5305857530230158194.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/21/60/b3/2160b384-2e34-cfa6-1d54-03646f774e8a/24UMGIM29455.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cinta Terakhir",
      "artist": "Ari Lasso",
      "audio": {
        "itunesId": 908267269,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/56/2b/01562bc4-7844-63bb-f729-6dc800eab671/mzaf_17656373392814893642.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/75/00/f2/7500f22a-0e9d-d2ef-dc8a-142ca1cade02/Ari_Lasso_-_Selalu_Ada.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Asmalibrasi",
      "artist": "Soegi Bornean",
      "audio": {
        "itunesId": 1473767654,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/74/39/2e7439d4-8724-9916-b4f5-75b5e2ed36aa/mzaf_14985834562734454687.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/8b/c7/ad/8bc7ad8e-b53d-ed3a-8609-efb33e38eb11/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Untukku",
      "artist": "Chrisye",
      "audio": {
        "itunesId": 1819850907,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/0a/c5/fd0ac5b5-f1e1-c129-ee84-f259c2a59663/mzaf_3022725235873816985.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b4/72/09/b4720975-f03e-5e56-81c2-8119ad3ad463/25UMGIM81877.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Aku Makin Cinta",
      "artist": "Vina Panduwinata",
      "audio": {
        "itunesId": 1775174252,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a5/f0/78/a5f07837-bbb9-8dd9-74a1-fd3faa5bfab0/mzaf_11822500774081702000.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/65/a9/e5/65a9e5cb-bf4f-4d38-d116-ed5aed1ba3ca/24UMGIM75526.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Satu",
      "artist": "Dewa 19",
      "audio": {
        "itunesId": 804649989,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/07/2a/e0072a29-05a9-fd7d-73c7-13dddfd36fcc/mzaf_9640794951197635328.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music4/v4/08/40/1f/08401f6f-f56c-21cc-a1a0-7df3e2504fee/dewa_Laskar_cinta.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cinta Sejati (Remastered 2024)",
      "artist": "Bunga Citra Lestari",
      "audio": {
        "itunesId": 1767762630,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cc/8f/d5/cc8fd557-6dc9-4296-503e-0d1814267ad1/mzaf_4586885795194189679.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b6/9b/79/b69b79f0-905c-ca43-6801-a9c3eaaa45d9/CINTA-SEJATI_BCL_REMASTERED-2024.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Cinta Sejati"
      ]
    },
    {
      "name": "Bukan Cinta Biasa",
      "artist": "Afgan",
      "audio": {
        "itunesId": 6803603994,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/92/b1/f5/92b1f57c-517a-9022-5282-4cfc2eed23b8/mzaf_18024425896241727047.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/60/16/16/60161622-d252-8fc4-9c9f-36c34fdc6299/0.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kasmaran",
      "artist": "Jaz",
      "audio": {
        "itunesId": 1212753359,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f4/55/d1/f455d182-d569-1196-aa5a-05c46b034928/mzaf_15245532447090360191.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/80/32/05/803205b5-acdb-c349-6021-a47643522ca3/886446414324.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sah!",
      "artist": "Bilal Indrajaya",
      "audio": {
        "itunesId": 6834790312,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/62/7c/ad/627cada3-da11-6c99-7da6-14341b33ec8d/mzaf_8785409222108521825.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cf/9a/58/cf9a5821-5b01-5f8f-d0ab-86f7b5b4c09b/859751105591_cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Sah"
      ]
    },
    {
      "name": "Terlukis Indah",
      "artist": "Rizky Febian & Ziva Magnolya",
      "audio": {
        "itunesId": 1574860369,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f0/fc/50/f0fc50da-ef53-fa5f-2eb1-bce80550a8f8/mzaf_2927300487344163288.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c9/91/43/c99143a2-b425-96cd-8471-d9bed0d69b95/21UMGIM61546.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Maukah Kau Menikah Denganku?",
      "artist": "Judika & Tiroy Sihotang",
      "audio": {
        "itunesId": 6818506386,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fb/12/de/fb12de2c-040e-f776-66c7-90d6007a877f/mzaf_13463370816677110460.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d8/df/23/d8df23c7-f7db-33e4-5380-17b5229eadf6/cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Maukah Kau Menikah Denganku"
      ]
    },
    {
      "name": "Cinta Pertama Dan Terakhir",
      "artist": "Sherina Munaf",
      "audio": {
        "itunesId": 1829897684,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/c1/77/9bc1776f-c7cd-d7b3-0b47-a32dfa168a88/mzaf_296112642197675368.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9d/54/f9/9d54f9ca-44ee-0466-01e2-0782e421d72c/25UM1IM02206.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Inikah Cinta",
      "artist": "M.E Voices",
      "audio": {
        "itunesId": 1638979477,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/28/fb/2728fb1d-288f-975e-6645-0480b5b026f8/mzaf_247299711813863036.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/1a/11/e4/1a11e4b8-d943-52ab-cd93-a7360178ebcd/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kau Adalah (feat. Rayi Putra)",
      "artist": "Isyana Sarasvati",
      "audio": {
        "itunesId": 1162739305,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2c/7f/49/2c7f49c6-c92c-20c6-1223-3063b7350e1d/mzaf_14220183053922989556.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/86/cc/a3/86cca316-3184-0a4d-0339-489e09c4e929/886446160283.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Kau Adalah"
      ]
    },
    {
      "name": "Surat Cinta Untuk Starla",
      "artist": "Virgoun",
      "audio": {
        "itunesId": 1882385863,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/de/46/e0de46e5-eff8-7ecc-7c28-620cc7e4f16e/mzaf_270646682256481600.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/12/70/8c/12708cff-7c7c-54e4-246c-77aed39bfc9a/8995888627628_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kita Lewati Berdua",
      "artist": "Overnight",
      "audio": {
        "itunesId": 6832300700,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/c1/db/a0c1db5c-a99b-e659-38b7-3db32c8ac070/mzaf_432659159577635364.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cf/df/72/cfdf720d-6e4b-6031-54a2-160f725f8423/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Adu Rayu",
      "artist": "Yovie Widianto, Tulus & Glenn Fredly",
      "audio": {
        "itunesId": 1639765384,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/6b/c7/196bc7a5-291f-7c3a-972b-7ca7ed7bd50c/mzaf_17553496471618513326.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/49/67/53/496753aa-6f3a-2019-2514-e744e7f5f8ca/22UMGIM79426.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Berawal Dari Tatap",
      "artist": "Yura Yunita",
      "audio": {
        "itunesId": 853560095,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/75/36/117536fc-d993-d5fd-975d-ba1760ed8906/mzaf_12944632525150179385.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/65/4a/46/654a46ed-33ea-d3c8-1464-a672bf4b7ec0/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "I Love You 3000",
      "artist": "Stephanie Poetri",
      "audio": {
        "itunesId": 1757870577,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/81/0e/8d/810e8da3-f63a-6877-72a2-2a3c5ce5df28/mzaf_6800591989714865693.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a6/7d/46/a67d4670-0faf-5122-7dc1-2f4775343ed6/artwork.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kasih Putih",
      "artist": "Glenn Fredly",
      "audio": {
        "itunesId": 326503967,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/0e/ee/b60eeeda-08b1-9ed1-5074-88afe00ca315/mzaf_15179191749264761227.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/b6/fe/be/mzi.mvgrkdcf.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Saat Bahagia",
      "artist": "UNGU & Andien",
      "audio": {
        "itunesId": 1827151846,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/d0/e5/54d0e5ec-4252-23a2-be84-fde983bc8ae8/mzaf_10001732920564358145.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2f/90/51/2f905118-2c80-2a91-db11-9fc90b1a5451/25UMGIM92213.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dia",
      "artist": "Sammy Simorangkir",
      "audio": {
        "itunesId": 1693801728,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/cc/30/adcc307a-cc79-9860-6109-376909968c84/mzaf_10964359085436829498.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/93/3f/43/933f4309-cadc-6d89-519c-430d2ff62345/5021732157171.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Terpesona",
      "artist": "Glenn Fredly & Audy",
      "audio": {
        "itunesId": 326616221,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/16/1b/21161b28-0c74-1f75-ae7d-c859c9f5f134/mzaf_14380351705789988273.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/78/b1/bd/78b1bd53-0567-dc0d-8d88-bbd15261a288/mzi.umwrfzzq.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Percayalah",
      "artist": "Afgan & Raisa",
      "audio": {
        "itunesId": 1823660988,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cf/1c/13/cf1c1334-7295-5785-3fc4-31da12277a85/mzaf_1453310371355766138.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/14/4b/f0144bd4-7737-377f-71b6-fb14d8e01492/25UMGIM89613.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WorkbookMusicCategory3: CategoryMetadata = {
  "name": "Sinetron OST",
  "folder": "sinetron-ost",
  "examples": [
    {
      "name": "Biarkan Jatuh Cinta",
      "artist": "ST12",
      "audio": {
        "itunesId": 1827897847,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/79/b6/0279b6a0-f846-0b93-06a5-392b59a57a24/mzaf_2473301550704198844.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/98/cf/f598cf3b-b375-d983-7b49-f07d12d19b9a/25UMGIM90600.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Biarkan Aku Jatuh Cinta"
      ]
    },
    {
      "name": "P.U.S.P.A.",
      "artist": "ST12",
      "audio": {
        "itunesId": 1827897853,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/31/26/78312615-ef7c-2005-ef81-4dfb82ae5930/mzaf_6848807790298895375.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/98/cf/f598cf3b-b375-d983-7b49-f07d12d19b9a/25UMGIM90600.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "P.U.S.P.A",
        "PUSPA"
      ]
    },
    {
      "name": "Bersama Bintang",
      "artist": "Drive",
      "audio": {
        "itunesId": 1173918852,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/2a/5d/c72a5dba-921d-5e9a-1bd1-7097918565ad/mzaf_14187059402509381323.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music111/v4/e1/90/e9/e190e93c-405b-118a-7911-939aca08abbb/3610155615669_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Antara Ada dan Tiada",
      "artist": "Utopia",
      "audio": {
        "itunesId": 535754933,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/03/5f/a5/035fa5df-abb1-2eaa-c81c-549c49cf99b2/mzaf_16250094817480422329.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/96/ed/a4/96eda454-1831-5ce6-7770-e08f84c52b97/Utopia.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kepompong",
      "artist": "sind3ntosca",
      "audio": {
        "itunesId": 1861716295,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/40/73/15/407315a0-94a1-e670-0589-92164c008642/mzaf_12008491649112592617.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/00/37/f8/0037f8c8-f212-9bdb-4a24-3fed12f32255/229694.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ruang Rindu",
      "artist": "Letto",
      "audio": {
        "itunesId": 1753312527,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/95/70/11957056-4c5e-b01e-241a-e1fea7f88638/mzaf_13807731679783580470.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/1a/ab/541aab9b-66fc-da63-2143-a8af88116045/24UMGIM29093.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sebelum Cahaya",
      "artist": "Letto",
      "audio": {
        "itunesId": 1753915079,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e2/09/af/e209af18-2e2b-d1ac-9afb-6a78a43e9f09/mzaf_16997207566684143257.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/ac/f4/57acf454-0e0d-ea78-031b-c56ca33f70eb/24UMGIM29517.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sudahi Perih Ini",
      "artist": "D’MASIV",
      "audio": {
        "itunesId": 1753916037,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/63/f1/d5/63f1d59e-ebd1-aade-f615-5e088012f2f5/mzaf_17288825900232928087.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/45/50/1f/45501fd0-cfa1-a8db-51b0-3b3114abde6d/24UMGIM29500.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Menunggumu",
      "artist": "Chrisye & peterpan",
      "audio": {
        "itunesId": 1791720552,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a6/1d/9d/a61d9ddc-7c31-24cf-c0bf-9e1ff09ea0cb/mzaf_8546670767112483962.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/37/2e/41/372e419c-d165-4f28-de58-c7f569229a21/24UMGIM29490.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Demi Cinta",
      "artist": "Kerispatih",
      "audio": {
        "itunesId": 1542653549,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/4b/98/674b98ef-9080-f40d-670c-0ea18028d712/mzaf_16696875424695594181.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/cb/dc/fb/cbdcfbee-8738-6c2d-83e2-8a09b5f773d9/190295124267.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Atas Nama Cinta",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1826927431,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e8/53/62/e8536249-3dd2-dd08-facc-a002ed82fc86/mzaf_18441028890990441393.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/74/9d/74/749d74cb-b619-e5a3-91be-a9518c15f811/25UMGIM92640.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kisah Kasih Di Sekolah",
      "artist": "Chrisye",
      "audio": {
        "itunesId": 1824108319,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/62/50/f6/6250f698-50a8-d9ae-f80d-606f34da2dba/mzaf_15379803448991948274.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/20/35/9c/20359c82-40f2-25da-8e06-b8300547cf9d/25UMGIM57284.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kenangan Terindah",
      "artist": "SAMSONS",
      "audio": {
        "itunesId": 1443625295,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/b0/82/dab082b9-1521-1d68-4ff0-4c5644b3659e/mzaf_1824218419488167261.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5f/6e/0d/5f6e0d5f-632c-549d-93b3-a77a6e9407c2/08UMGIM13043.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bahasa Kalbu",
      "artist": "Titi DJ",
      "audio": {
        "itunesId": 538329626,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/54/26/ba/5426ba4c-13d2-8ae4-79bb-59db503a728a/mzaf_8990592207334794198.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/d9/1c/b8/d91cb874-0ebe-0b74-ad9e-f190c0bbf499/Titi_Dj_Bahasa_Kalbu.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Keliru",
      "artist": "Ruth Sahanaya",
      "audio": {
        "itunesId": 592679670,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/53/b4/5b53b4b6-7151-2b43-5715-614916970096/mzaf_14575037881953221171.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/13/ba/4e/13ba4ede-4471-0795-269a-a812e0ea0ba4/Ruth.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bayang Semu",
      "artist": "UNGU",
      "audio": {
        "itunesId": 1830409526,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/f6/02/41f60218-3ca0-8737-f391-98c1f39bb04d/mzaf_2573917759357949146.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/80/f5/ef/80f5ef1b-63be-b980-d97c-95d5282b621e/25UM1IM02725.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kekasih Bayangan",
      "artist": "Cakra Khan",
      "audio": {
        "itunesId": 1220666774,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ed/ad/dd/edaddd14-4c04-ed84-1c92-2836113219db/mzaf_5187256306364031767.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music91/v4/e6/24/c0/e624c008-4e0d-bb29-bae7-d0f8c6e02c43/KekasihBayangan-iTunes-2.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Seluruh Cinta",
      "artist": "Siti Nurhaliza & Cakra Khan",
      "audio": {
        "itunesId": 1481089495,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/4a/67/fe/4a67fee1-5617-98ed-54ce-fd4d24827105/mzaf_14863276301313160602.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/2a/4e/0c/2a4e0c9a-7487-84e9-5453-26d994857182/Siti_Nurhaliza_Cakra_Khan_-_Seluruh_Cinta.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Matahariku",
      "artist": "Agnes Monica",
      "audio": {
        "itunesId": 532088588,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/08/ef/4a/08ef4a79-bc18-ecc2-5203-d14ab35c5988/mzaf_4861528409473515791.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/22/65/3f/22653f0d-fca2-20b8-5253-8b3d42af5494/Agnes_-_1400.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Para Pencari Mu",
      "artist": "UNGU",
      "audio": {
        "itunesId": 1846626058,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b7/83/4d/b7834dbd-cfd4-e777-cf1d-c89229728d61/mzaf_13293787326503240096.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2e/99/ab/2e99ab6c-11de-7466-e2ed-4edfbab831ce/25UM1IM02693.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Para Pencarimu",
        "Para Pencari-Mu"
      ]
    },
    {
      "name": "Aku Bukan Untukmu",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1832682348,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e3/57/f1/e357f14d-e01a-bf36-82d6-3e9e2e6f1ec4/mzaf_14625260959471268303.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/47/bc/ca/47bcca73-cf5f-ad80-1283-3a1bb1ded547/25UM1IM02730.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tegar",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1846625324,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/be/94/2b/be942bc9-18b9-a5d2-9bd1-c0bfe7385957/mzaf_17219020911284811522.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/93/5e/3e/935e3ee4-7312-7ad0-26b7-fb07d7eff3ad/25UM1IM02745.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pudar",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1832682353,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ca/20/7f/ca207fa8-d897-51c3-8420-4e756cab6551/mzaf_7203607587796615889.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/47/bc/ca/47bcca73-cf5f-ad80-1283-3a1bb1ded547/25UM1IM02730.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kini",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1846626432,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a4/cd/d0/a4cdd05a-446c-19e9-4139-069658c4d183/mzaf_12067775011433056723.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/10/bd/ce/10bdce95-6fbc-bbfd-b5ae-7bd774df9b1c/25UM1IM02728.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Malam Pertama",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1846626286,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/4c/0f/804c0f9d-afeb-122d-3136-9cd13de98c42/mzaf_7118370235945355128.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/10/bd/ce/10bdce95-6fbc-bbfd-b5ae-7bd774df9b1c/25UM1IM02728.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sakura",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1846626424,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/19/49/0219490a-14c3-9067-0e77-77d4fd8d7535/mzaf_17924666035065166152.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/10/bd/ce/10bdce95-6fbc-bbfd-b5ae-7bd774df9b1c/25UM1IM02728.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Perawan Cinta",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1846626296,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/04/04/8d/04048d6b-9f18-07ce-e7db-a76024dd8efd/mzaf_986358831876953.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/10/bd/ce/10bdce95-6fbc-bbfd-b5ae-7bd774df9b1c/25UM1IM02728.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dengan Nafasmu",
      "artist": "UNGU",
      "audio": {
        "itunesId": 1846625687,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0e/ed/4f/0eed4f5b-ef04-6e02-0eb4-a32348063bd7/mzaf_17275389994123238437.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d9/de/e4/d9dee48e-b032-a940-c45f-40defd252adf/25UM1IM02697.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mencintamu Sampai Mati",
      "artist": "Utopia",
      "audio": {
        "itunesId": 880001933,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/9f/a6/71/9fa671e8-80a0-ab92-6f94-ea09d4533fe8/mzaf_14728966333273022482.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/9e/1d/9a/9e1d9a96-3436-4c55-1bb9-42d00e3750a9/GGS_COVER.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sandaran Hati",
      "artist": "Letto",
      "audio": {
        "itunesId": 1753916867,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/9e/53/3b9e53c9-d916-e39a-4428-a21c5f1e96ac/mzaf_5896142664582247530.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/42/98/d5/4298d545-ed27-588f-58c5-3882747cbf7c/24UMGIM29514.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tanpa Batas Waktu",
      "artist": "Ade Govinda & Fadly",
      "audio": {
        "itunesId": 1524325871,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f4/44/5f/f4445f90-d4af-52a1-ac86-0f7b92ca019b/mzaf_2454877609419080215.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/6c/c0/c7/6cc0c722-550b-fe70-b438-6613e927ec58/TanpaBatasWaktu_3000.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pernikahan Dini",
      "artist": "Agnes Monica",
      "audio": {
        "itunesId": 535081944,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b3/b2/2c/b3b22cc4-521d-a55e-ef59-706d6f2d0eb3/mzaf_14446013028203532913.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/b5/0a/75/b50a756a-dfba-c6eb-c0a9-4e59c7a39c88/Love_Theme.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bukan Cinta Manusia Biasa",
      "artist": "Dewa 19",
      "audio": {
        "itunesId": 1594602981,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/64/2b/7a642b49-a5d3-bc1a-078b-92cd65d1e0c1/mzaf_11404894188725613483.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/39/59/b0/3959b0f9-d9f1-a458-44db-6d1dd2f60a05/190296432903.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cintamu Adalah Takdirku (feat. Teuku Wisnu)",
      "artist": "Indah Dewi Pertiwi",
      "audio": {
        "itunesId": 627864843,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b8/40/fb/b840fb09-5023-fdad-c59d-b672ea842e45/mzaf_6100908526064570208.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/9d/f3/1d/9df31d99-254e-40a5-bc7e-aa50f896a930/IDP_hipnotis.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Cintamu Adalah Takdirku"
      ]
    },
    {
      "name": "Tiada Guna lagi",
      "artist": "Repvblik",
      "audio": {
        "itunesId": 1693810614,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/d2/85/c1/d285c145-0b24-e1b3-faa6-c1d71f2ce8ff/mzaf_11513839078771772100.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/df/52/05/df520527-f8c7-5442-333b-ae727f47e87e/5021732157119.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Main Hati",
      "artist": "Andra And The Backbone",
      "audio": {
        "itunesId": 1566327371,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/56/b3/45/56b3457d-289a-2c06-7322-8caeb2579e03/mzaf_17914744465497219111.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f3/86/8f/f3868f33-2179-fdcd-4925-6349bf02f91c/190296749278.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pemain Cinta",
      "artist": "ADA Band",
      "audio": {
        "itunesId": 1566631839,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/79/03/36/790336cd-a39d-29f0-1906-fe4b807f71e2/mzaf_16193283522240132899.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/3e/3f/50/3e3f50bc-d107-872a-762e-779599418875/190296747847.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Semakin Ku Kejar Semakin Kau Jauh (SKSJ)",
      "artist": "Five Minutes",
      "audio": {
        "itunesId": 1566640363,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/41/45/46/41454668-df29-6793-9350-47e70f658936/mzaf_7499417983572410271.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/dd/9a/63/dd9a63ba-8879-55bd-c1bd-f6a78b8a8627/190296749391.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Semakin Ku Kejar Semakin Kau Jauh",
        "SKSJ"
      ]
    },
    {
      "name": "Beribadah Yok",
      "artist": "GIGI",
      "audio": {
        "itunesId": 1610006902,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/dd/f8/98/ddf8980c-04a5-d073-0b0b-58d98fbeca9f/mzaf_4886547139113086966.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/20/bc/c3/20bcc375-748a-4fe2-df1d-5c0048a60ac6/8994925146436.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sajadah Panjang",
      "artist": "GIGI",
      "audio": {
        "itunesId": 326493084,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/a3/3c/4d/a33c4d37-de7e-8ac9-13fb-a88caea43481/mzaf_13881272539332064862.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/13/05/16/mzi.ynkaoyom.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lailatul Qadar",
      "artist": "GIGI",
      "audio": {
        "itunesId": 326493276,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/fa/f0/ac/faf0ac3c-97e6-d645-9dfc-428afff58107/mzaf_412321536867456401.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/75/7d/e4/mzi.byhewsyu.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mesin Waktu",
      "artist": "Budi Doremi",
      "audio": {
        "itunesId": 1882699483,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/32/26/ee/3226ee45-3f95-e337-f011-0c8d3afc987e/mzaf_6703530948837339.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/61/a1/b2/61a1b2e7-9372-34cf-4f00-e3963c32cd92/810009365310_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Melangkah Lagi",
      "artist": "Gita Gutawa",
      "audio": {
        "itunesId": 471904270,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/66/6e/03/666e038e-18b1-69a6-a491-4a758a18e891/mzaf_8670090125443484499.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/32/3a/d4/mzi.kovbfcwb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cinta Ini Seluas Samudera",
      "artist": "Rafael Tan",
      "audio": {
        "itunesId": 1559245108,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview114/v4/52/2b/6f/522b6f9f-fdfa-2408-7c9c-58d33d811a75/mzaf_18187180771069910388.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ce/57/f3/ce57f3c5-390b-6112-aef4-537586713bd5/190296728457.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Elang",
      "artist": "Dewa 19",
      "audio": {
        "itunesId": 532180257,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/12/e0/7d12e02a-dc19-da16-2656-9f0bb4024ca2/mzaf_13844956358123424580.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/3b/ec/30/3bec30fc-5686-1c00-6829-31970f967fd0/Dewa19.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WorkbookMusicCategory4: CategoryMetadata = {
  "name": "Indonesian Indie",
  "folder": "indonesian-indie",
  "examples": [
    {
      "name": "Secukupnya",
      "artist": "Hindia",
      "audio": {
        "itunesId": 1461737327,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/0a/69/6c0a69ee-2ee3-71a5-6309-856cd8df3dbc/mzaf_12077485430227741710.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/78/40/1b/78401b33-86a4-8d5b-5cc4-b2a965d8cb28/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Evaluasi",
      "artist": "Hindia",
      "audio": {
        "itunesId": 1456264904,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3f/76/8b/3f768b2d-8843-f368-9235-78b3e3fe9871/mzaf_10478617535469036592.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/83/f6/8f/83f68f0a-8a30-9653-a3e2-dc37d9714946/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rumah Ke Rumah",
      "artist": "Hindia",
      "audio": {
        "itunesId": 1481804589,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/6a/33/2f6a3387-87af-d371-2fac-eafdae28a8f2/mzaf_5489739214735589568.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/2a/da/57/2ada5765-472f-3193-11a3-861db06da99d/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cincin",
      "artist": "Hindia",
      "audio": {
        "itunesId": 1691585282,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/b6/76/0fb6764d-be60-02f7-fcc9-161ca440a10a/mzaf_3227369514347113276.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7f/5f/99/7f5f99c7-1ddd-93cb-9b79-7efec9d6dd53/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kita Ke Sana",
      "artist": "Hindia",
      "audio": {
        "itunesId": 1694217962,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/40/cd/85/40cd852a-41d4-765f-cf5f-6993c548890e/mzaf_710349980566724840.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/dc/0f/bb/dc0fbb02-3c68-ee46-632d-24e564d88771/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "everything u are",
      "artist": "Hindia",
      "audio": {
        "itunesId": 1793295104,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/cb/60/abcb6010-e7cd-2a91-3cd2-e1c9cbd9cb75/mzaf_4791923426563091224.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/f8/d2/57f8d295-5ea9-f7b2-70ff-9494ce50fc5c/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Nina",
      "artist": ".Feast",
      "audio": {
        "itunesId": 1749943602,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/06/80/1c/06801c98-6d91-292c-52c6-93104dc0553a/mzaf_9433716051835362604.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f1/28/34/f12834cb-932f-cca6-58d7-3b5a790d83c2/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tarot",
      "artist": ".Feast",
      "audio": {
        "itunesId": 1760139480,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b4/e1/a5/b4e1a53b-ecad-986c-3305-c523ffcde555/mzaf_6946463728211422361.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/07/95/66/07956604-57ed-5a20-3c98-536c847f8ac2/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mangu (feat. Charita Utami)",
      "artist": "Fourtwnty",
      "audio": {
        "itunesId": 1620154633,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ae/13/37/ae1337bf-7a9e-688b-b12c-0d72cff4a521/mzaf_11640501023499013282.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/12/67/6a/12676ab7-6d68-0dac-a3ee-aee732198f53/859761675336_cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Mangu"
      ]
    },
    {
      "name": "Zona Nyaman (From \"Filosofi Kopi 2: Ben & Jody)",
      "artist": "Fourtwnty",
      "audio": {
        "itunesId": 1503120873,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/db/fe/5cdbfedc-be1d-4697-ba2b-df085869d686/mzaf_12307485294514196335.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/83/47/85/8347855c-2035-9182-039b-3dffa8c3d64d/859737649002_cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Zona Nyaman"
      ]
    },
    {
      "name": "Fana Merah Jambu",
      "artist": "Fourtwnty",
      "audio": {
        "itunesId": 1502351394,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/ac/fc/e5acfcbc-68f4-af69-0c89-85bf8eb2dd2c/mzaf_5081249248588974062.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/da/c1/0a/dac10aa3-169e-8d0c-7e44-c251fd4aa581/859737648661_cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Aku Tenang",
      "artist": "Fourtwnty",
      "audio": {
        "itunesId": 1502351061,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a4/f8/9e/a4f89e73-fbf6-49dc-45de-f51a0b826fa2/mzaf_14898922121171675410.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/da/c1/0a/dac10aa3-169e-8d0c-7e44-c251fd4aa581/859737648661_cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bertaut",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1512861068,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/5f/0f/695f0f18-4d4a-e00f-557a-482ba64c4390/mzaf_16230878472979709887.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1d/10/9b/1d109b17-1bbf-1894-e774-4d9ad6baa7b3/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sorai",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1446698618,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/17/4a/db174ab3-8a22-65e4-416f-35955cd4410e/mzaf_2366501307663742132.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/26/f8/ca/26f8cabe-a810-ba69-9239-5ea86c487a96/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rumpang",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1435761020,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/76/67/df/7667df27-1c1e-75d0-f642-e30b6fd5fb69/mzaf_17292244607326394811.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4f/d3/55/4fd355ba-f0e8-b035-d424-fc29e6f7863e/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rayuan Perempuan Gila",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1689165737,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e4/6e/2d/e46e2d19-527b-8b0c-f0f6-652e9dc410d9/mzaf_11777851144159489769.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8d/6f/fa/8d6ffae9-5a5f-75bd-d626-756a539e1b78/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Semua Aku Dirayakan",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1695703750,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/be/b2/98beb2bf-878a-0e2c-6167-fec0d2f4fc87/mzaf_13873619236384310046.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c1/b0/f7/c1b0f7fa-f141-7c53-9531-0b248b06e96c/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tawa",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1700524693,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/5c/62/ce/5c62ce34-04ce-ee85-c6e6-9857aba05493/mzaf_9007538667424472931.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/be/bb/e6/bebbe63d-f4b2-d397-ace0-4f58e5278eca/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Untuk Perempuan Yang Sedang Di Pelukan",
      "artist": "Payung Teduh",
      "audio": {
        "itunesId": 936241611,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/28/01/78280158-2d63-9d1f-40a1-bf05aeeb5c22/mzaf_10176596583474922921.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/23/1f/27/231f27f0-5396-f80b-fce1-7c8cd2c5a9d0/cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Untuk Perempuan yang Sedang Dalam Pelukan"
      ]
    },
    {
      "name": "Resah",
      "artist": "Payung Teduh",
      "audio": {
        "itunesId": 936241615,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/8d/80/3b8d807c-591c-1601-7d46-3b9c98946922/mzaf_5718327092622819786.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/23/1f/27/231f27f0-5396-f80b-fce1-7c8cd2c5a9d0/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Angin Pujaan Hujan",
      "artist": "Payung Teduh",
      "audio": {
        "itunesId": 936241613,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/08/f8/12/08f812db-23df-db59-d014-0063a0b21d38/mzaf_13796950286547978365.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/23/1f/27/231f27f0-5396-f80b-fce1-7c8cd2c5a9d0/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Berdua Saja",
      "artist": "Payung Teduh",
      "audio": {
        "itunesId": 936241606,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fc/12/31/fc1231b9-b92d-a5f3-f1d2-8d3f852b12e4/mzaf_7262968210604949480.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/23/1f/27/231f27f0-5396-f80b-fce1-7c8cd2c5a9d0/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Yang Patah Tumbuh, Yang Hilang Berganti",
      "artist": "Banda Neira",
      "audio": {
        "itunesId": 1840643726,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/ac/c2/98acc20e-90db-a2d1-b292-80ea7adaa2fe/mzaf_12081120877037651871.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9a/83/cd/9a83cd3e-f02f-4c0a-6f14-e369988de389/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Runtuh",
      "artist": "Feby Putri & Fiersa Besari",
      "audio": {
        "itunesId": 1594265417,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/dd/c3/ae/ddc3aeb1-33dc-73a6-042b-c7d9cd901133/mzaf_2813691836424404100.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3d/28/f8/3d28f883-fc1a-a88d-3768-2db3a0c0d461/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kenangan Manis",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 1787344904,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0a/7b/a3/0a7ba3ba-47b8-e655-6549-6d0ac06efa73/mzaf_921592617450586535.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/64/c2/77/64c277c6-5ef3-8d5c-9a58-c1e55db864ae/3615933085924.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Monolog",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 1787345003,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/b2/8a/22b28ac4-1162-2688-c2c9-b3367f48caa3/mzaf_18071050521705730116.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/64/c2/77/64c277c6-5ef3-8d5c-9a58-c1e55db864ae/3615933085924.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "One Only",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 1787344900,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/5c/1f/da5c1f2e-3810-fd68-570f-3a4d3548a55c/mzaf_693755043435942457.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/64/c2/77/64c277c6-5ef3-8d5c-9a58-c1e55db864ae/3615933085924.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "I Love You but I'm Letting Go",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 1787345001,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b0/a5/ef/b0a5ef28-616f-faf5-e342-4ddabe34195f/mzaf_4770769771672478126.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/64/c2/77/64c277c6-5ef3-8d5c-9a58-c1e55db864ae/3615933085924.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Flying Solo",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 1787344768,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9f/10/84/9f108468-66ad-54fd-3e84-0ff89194df68/mzaf_6822241449547461625.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/42/c7/f442c726-f2a1-c045-829e-45f33f2fe1d0/3615939061533.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "April",
      "artist": "Fiersa Besari",
      "audio": {
        "itunesId": 1869207678,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/40/29/1140296c-9d64-675e-737f-cf3e011b3e0f/mzaf_6642804713979993553.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/db/ea/a7/dbeaa7b3-783f-7485-39c3-467015afa11b/3823369.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pelukku Untuk Pelikmu (From \"Imperfect: Karier, Cinta, & Timbangan\")",
      "artist": "Fiersa Besari",
      "audio": {
        "itunesId": 1486341001,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/e6/64/9ae6644f-8717-dc9d-2b09-0bad6e88b720/mzaf_5015448268616914152.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/42/e4/78/42e478e7-a71d-7f73-f9e4-3b2234be6e56/cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Pelukku untuk Pelikmu"
      ]
    },
    {
      "name": "Amin Paling Serius",
      "artist": "Sal Priadi & Nadin Amizah",
      "audio": {
        "itunesId": 1464658606,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/29/a0/f5/29a0f582-802b-f0f2-3ebe-d0e5c4247c88/mzaf_2607710843636862486.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/ed/01/fa/ed01fab9-760e-eb56-5215-35afa8d37706/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gala bunga matahari",
      "artist": "Sal Priadi",
      "audio": {
        "itunesId": 1737268494,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f2/7c/a1/f27ca1f0-12a3-a7c4-4158-97491a2f1efd/mzaf_7079244332144273794.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fa/a8/4c/faa84c4f-0f09-3730-6460-8c53e9dc159d/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mesra-mesraannya kecil-kecilan dulu",
      "artist": "Sal Priadi",
      "audio": {
        "itunesId": 1612160414,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e9/00/d9/e900d94a-fbff-b337-11c4-4836c75b6b9e/mzaf_17946621546497672563.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/81/51/9c/81519c25-1dcb-5d1c-8445-10e0e14086f3/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Terbuang Dalam Waktu",
      "artist": "Barasuara",
      "audio": {
        "itunesId": 1699730098,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/60/38/0b/60380bc2-e4d6-84e5-3940-216f8374a6fa/mzaf_14886502015791425047.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/32/e0/62/32e06291-5849-ee28-bdfa-4fcbe8c76730/859776425711_cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bahas Bahasa",
      "artist": "Barasuara",
      "audio": {
        "itunesId": 1510610352,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/5b/cb/e95bcb2b-f5a1-2234-50c4-c9007be23bd7/mzaf_331111829195402143.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/05/d3/fa/05d3fab3-9205-a10f-a66f-499c84a29969/20UMGIM29399.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Timur",
      "artist": "The Adams",
      "audio": {
        "itunesId": 1455877967,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b5/7c/24/b57c2419-bd51-164f-1ea3-d9bde755af31/mzaf_16330472991935115756.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/1d/be/c7/1dbec744-41d7-886b-3f6d-dcebed21e875/859730888613_cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ini Abadi",
      "artist": "Perunggu",
      "audio": {
        "itunesId": 1867165038,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/50/b9/d2/50b9d23e-9c29-f8a5-315a-70fe90d191df/mzaf_17144605862017180410.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/46/f9/d8/46f9d899-0194-e9f1-5ea0-c4c4719a53b7/3551441.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lampu Merah",
      "artist": "The Lantis",
      "audio": {
        "itunesId": 1730719383,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/8a/6f/c9/8a6fc979-ee78-2619-cd32-837167968721/mzaf_3242526217779328719.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/8c/b9/1d/8cb91dae-87af-b438-d819-d48895f62a35/195937537399.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sesi Potret",
      "artist": "eńau & Ari Lesmana",
      "audio": {
        "itunesId": 1868326920,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/04/65/ed/0465ed21-5925-0ef9-9431-2c2113f6c774/mzaf_11673502120588688638.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3d/e1/41/3de14120-ccc4-3cb4-0d93-541b551bd1c5/26UMGIM01710.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pilu Membiru",
      "artist": "Kunto Aji",
      "audio": {
        "itunesId": 1509862728,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/99/09/67990954-c9ad-ade0-dca9-65d596577c40/mzaf_4679644642760871947.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/c1/32/07/c13207c5-316a-a5e3-863a-29d4b70419aa/20UMGIM30613.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Adam",
      "artist": "Pamungkas",
      "audio": {
        "itunesId": 6801077492,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/66/8b/5c668b99-2e67-6870-b900-96043cd84c72/mzaf_7157917623424498733.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/66/09/0c/66090c25-9844-520c-315e-d03a9d6d2c33/8721554188038.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hilang",
      "artist": "rumahsakit",
      "audio": {
        "itunesId": 6784357281,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/a4/55/f6a455d9-124e-474c-101f-e2fc1067afdb/mzaf_13003636458034093623.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/63/6e/02636e8f-2cae-fcee-1463-1da89a65606f/0.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hagia",
      "artist": "Barasuara",
      "audio": {
        "itunesId": 1510610353,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/35/73/05/3573054d-a253-2bf0-efcc-ff686729aba6/mzaf_8588474634429004512.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/05/d3/fa/05d3fab3-9205-a10f-a66f-499c84a29969/20UMGIM29399.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gemilang",
      "artist": "Perunggu",
      "audio": {
        "itunesId": 1830230463,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5f/ee/ed/5feeed6b-56f6-731e-a5e1-5a203406c5db/mzaf_3932496819632594899.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0b/a8/73/0ba8733c-7a06-2167-169d-87a21fcab951/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bunga Maaf",
      "artist": "The Lantis",
      "audio": {
        "itunesId": 1778455708,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/f8/02/a2f8020b-8a38-c37d-0db8-dadaed88ac67/mzaf_2733796160218401958.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4b/8b/94/4b8b9447-9525-74ef-44cd-f5409151a778/5021732545244.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Selaras",
      "artist": "Kunto Aji & Nadin Amizah",
      "audio": {
        "itunesId": 1638951157,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview122/v4/cb/e1/23/cbe12394-1356-9be8-98d3-9d8f78515aba/mzaf_13751819954617517537.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/dc/ea/87/dcea8716-4894-6724-57cf-c5fdf501ebc6/859764727605_cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Me & My Boyfriend",
      "artist": "Mocca",
      "audio": {
        "itunesId": 979451144,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/2c/4c/8a/2c4c8ae2-edcb-5045-dc8a-81801f790c52/mzaf_10019983729952473416.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music5/v4/2b/eb/06/2beb061d-1982-f128-659f-69b5cefc5854/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cinta Melulu",
      "artist": "Efek Rumah Kaca",
      "audio": {
        "itunesId": 1141486356,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/87/92/7e/87927e53-81e9-f3b6-86d9-47307411e1f0/mzaf_6486510842672993273.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/17/40/28/174028f3-1584-ad8a-47ee-adc682271edf/889326737650_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Beranjak Dewasa",
      "artist": "Nadin Amizah",
      "audio": {
        "itunesId": 1512860764,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1f/1e/42/1f1e42a8-523c-5d98-9569-c4e622c6122b/mzaf_3829806390269407722.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1d/10/9b/1d109b17-1bbf-1894-e774-4d9ad6baa7b3/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WorkbookMusicCategory5: CategoryMetadata = {
  "name": "K-Pop Hits",
  "folder": "k-pop-hits",
  "examples": [
    {
      "name": "Ditto",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1657231962,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/72/66/8572665a-d35f-ce5d-43c5-9ae4b69b4b46/mzaf_2317272666428796662.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f6/29/42/f629426e-92fe-535c-cbe4-76e70850819b/196922287107_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cupid",
      "artist": "FIFTY FIFTY",
      "audio": {
        "itunesId": 1762365714,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/34/e3/8934e3f9-28bf-fae8-d862-7fafc9a7bec5/mzaf_15174989071406241005.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6b/2e/aa/6b2eaa77-af21-4b0d-5ae0-2062cbf44e55/196872355437.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "That That (prod.&feat. SUGA of BTS)",
      "artist": "PSY",
      "audio": {
        "itunesId": 1698053100,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f2/1f/5c/f21f5c62-9a6a-80f3-54fc-279fdb7730ae/mzaf_11603143425573286587.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/05/3d/8c/053d8c68-eba1-3bb7-6445-39c085b91c1c/8809856802354.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "That That (prod. & feat. SUGA of BTS)",
        "That That"
      ]
    },
    {
      "name": "After LIKE",
      "artist": "IVE",
      "audio": {
        "itunesId": 1639416903,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/78/11/af78116e-4e31-2cf6-faf6-e62ca99d7196/mzaf_4773771462355548204.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/01/f5/0a/01f50af1-89da-cb51-a809-c613600451e9/196925429900.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "OMG",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1659513445,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/d4/4a/a7d44a6d-0044-36dc-4061-a90fb469c849/mzaf_14382190698601624004.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/48/96/08/4896085e-b550-cb0a-3e5b-1f203521cb82/196922265464_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "POP!",
      "artist": "NAYEON",
      "audio": {
        "itunesId": 1624932774,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/64/32/616432a6-ca38-85af-669e-71f289dcc7b4/mzaf_3054098699585401192.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7b/60/91/7b609184-0a78-7c15-8bec-168e044bc292/738676859614_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pink Venom",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1644020439,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e9/cd/4f/e9cd4f73-7de8-bf29-9b27-5c676f0c6c28/mzaf_17373911174835163292.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a1/ad/94/a1ad94e7-4ef7-69ad-5c12-8318ba6fb6ca/BLACKPINK_BORN_PINK.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "FLOWER",
      "artist": "JISOO",
      "audio": {
        "itunesId": 1678664649,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/df/b0/fedfb0cb-d93a-fb60-2a3d-719e1f74968d/mzaf_3325318025147233907.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c0/13/d1/c013d179-4cc3-0f48-e3e8-7b977e38dc0c/JISOO_Digital_Cover_4000px.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Like Crazy",
      "artist": "Jimin",
      "audio": {
        "itunesId": 1676947244,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1c/56/c8/1c56c82f-72e2-f4dc-7260-4b8a2c531abe/mzaf_12790315781597171613.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/41/a1/a5/41a1a5cb-22ac-0cef-a48c-5d00b1727320/196922330674_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Queencard",
      "artist": "i-dle",
      "audio": {
        "itunesId": 1802620989,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/40/a5/4540a5a8-906d-718e-6681-86c8b4c0c019/mzaf_1989940222119268016.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7b/59/56/7b59565a-c6bd-a615-9cc2-955cb8481dfb/8804775254703.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "UNFORGIVEN",
      "artist": "LE SSERAFIM & Nile Rodgers",
      "audio": {
        "itunesId": 1682502472,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/05/0c/fd050c13-7a38-55fd-3d97-ca5f976915b1/mzaf_9965317674295586639.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/27/13/c3/2713c389-4f01-b5e7-59f5-3204b37cb594/196922444470_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "UNFORGIVEN (feat. Nile Rodgers)"
      ]
    },
    {
      "name": "Attention",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1635469694,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/13/33/80/13338088-6e32-3cb4-818b-d3d5b4d46c60/mzaf_6427935611641023860.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/4e/64/34/4e64344b-3ac6-c503-2c41-257a15401416/192641873096_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "I AM",
      "artist": "IVE",
      "audio": {
        "itunesId": 1680047366,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7d/58/dc/7d58dcfe-20ae-643e-d160-2bbb49628383/mzaf_15653119750983230833.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/3a/23/b7/3a23b7f4-0b43-df9d-b7e4-14f992443324/197188335663.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "S-Class",
      "artist": "Stray Kids",
      "audio": {
        "itunesId": 1686489691,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/90/f5/66/90f56683-00f0-b3d0-ed97-f04cf2cb49a5/mzaf_12039515172804921382.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5a/3b/1e/5a3b1e2f-1b70-a4b0-6d4d-a33a770f361f/738676860696_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Super Shy",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1692686518,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/0c/47/a00c4790-3bbe-c669-fc8b-d8779508b512/mzaf_4170831274187670095.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/63/e5/e2/63e5e2e4-829b-924d-a1dc-8058a1d69bd4/196922462702_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Perfect Night",
      "artist": "LE SSERAFIM",
      "audio": {
        "itunesId": 1712731159,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bc/f7/7f/bcf77f57-ea7e-e483-aa46-6cb919eee7e5/mzaf_16548890274351085831.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a0/cd/40/a0cd4013-89cf-0554-0aa5-1ac5a0bb3db1/196922680779_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Standing Next to You",
      "artist": "Jung Kook",
      "audio": {
        "itunesId": 1709554997,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/17/e4/44/17e4443f-ccac-37e9-ae7e-c27652c8bb7c/mzaf_1611321858020850805.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/86/78/b4/8678b4b3-2341-7239-b6cb-bcfdaef0e4e0/196922656545_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fast Forward",
      "artist": "JEON SOMI",
      "audio": {
        "itunesId": 1701030729,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f3/d2/86/f3d286cc-9db2-57d9-104f-8f62d5dee265/mzaf_17154864206026219223.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c2/19/99/c2199929-fa9f-d750-b189-d6841efdeb83/dj.glfmwaaq.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "ETA",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1695951900,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fb/eb/dc/fbebdc04-d035-0b34-6df7-7c7e73e1c5ce/mzaf_1666920854414573023.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/4b/7e/d34b7e1e-af3b-43b6-2949-7a8c652a1bc9/196922462726_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Eve, Psyche & The Bluebeard’s wife",
      "artist": "LE SSERAFIM",
      "audio": {
        "itunesId": 1682502483,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/58/b6/a4/58b6a479-4750-bc36-83ef-dc096e80e512/mzaf_7713972725375701992.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/27/13/c3/2713c389-4f01-b5e7-59f5-3204b37cb594/196922444470_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "BOUNCY (K-HOT CHILLI PEPPERS)",
      "artist": "ATEEZ",
      "audio": {
        "itunesId": 1691699796,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/06/71/42/06714261-4569-2c21-08eb-24e14a1c43e9/mzaf_11114569860201605765.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3d/b9/86/3db98693-a348-6e05-3e41-78626b4237bb/196871212342.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "BOUNCY"
      ]
    },
    {
      "name": "ANTIFRAGILE",
      "artist": "LE SSERAFIM",
      "audio": {
        "itunesId": 1682502298,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f2/d1/ca/f2d1ca54-daf6-5fcf-f00c-d5f0e6c61db4/mzaf_12674104195853522476.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/27/13/c3/2713c389-4f01-b5e7-59f5-3204b37cb594/196922444470_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Talk that Talk",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1635656417,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/af/06/2d/af062de7-ce45-0e8f-d8b9-0ae4adf05bb4/mzaf_10856190615663409571.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/6d/80/45/6d8045ba-5b0e-c88a-0736-87fd14665e69/738676859874_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Run BTS",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627575780,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e5/af/24/e5af24e2-2774-9b79-65ff-1e1996e35fc0/mzaf_17704554323833805410.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rover",
      "artist": "KAI",
      "audio": {
        "itunesId": 1676048222,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/ea/ba/b1eabad7-3e54-4c86-2996-bd51e1a190f0/mzaf_16581169294573760282.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c5/09/f1/c509f19f-d565-c84a-d8da-7d4d280b5a9f/KAI_M03_Rover_DC.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fighting (feat. Lee Young Ji)",
      "artist": "BSS",
      "audio": {
        "itunesId": 1668145595,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1e/d7/70/1ed770be-2291-1a32-4a96-3efc348738da/mzaf_3487491780203244552.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/df/ec/37/dfec37b0-9c39-dfce-fefe-61cfd05e1680/196922266546_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Fighting"
      ]
    },
    {
      "name": "VIBE (feat. Jimin)",
      "artist": "TAEYANG",
      "audio": {
        "itunesId": 1682414864,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/aa/86/03aa862f-03d6-0308-632d-3f31abb99b12/mzaf_2096115157892267209.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/68/67/c2/6867c2a5-a4f4-8d13-9e4f-034599c5d2e0/taeyang_cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "VIBE (feat. Jimin of BTS)",
        "VIBE"
      ]
    },
    {
      "name": "Nxde",
      "artist": "i-dle",
      "audio": {
        "itunesId": 1802482389,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/0e/2d/6e0e2d82-0d88-d64a-0896-a9a256987ede/mzaf_14643312620799506490.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1b/d6/16/1bd61685-ddd6-e982-c686-61f669354dad/196922202544.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "CASE 143",
      "artist": "Stray Kids",
      "audio": {
        "itunesId": 1644436109,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/ad/97/39ad97c4-b6eb-6dc5-bcb7-86b6a5f294b0/mzaf_1058898013020560292.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b9/bc/58/b9bc58ce-2d5e-74a5-c1da-9c8e596a6625/738676860030_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hype Boy",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1635469851,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/f3/08/85f30899-e93c-35e2-4742-df57fc2d3552/mzaf_14134842621180071043.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/4e/64/34/4e64344b-3ac6-c503-2c41-257a15401416/192641873096_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "LOVE DIVE",
      "artist": "IVE",
      "audio": {
        "itunesId": 1616804152,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/71/d4/b171d4a4-0446-b7d6-d778-7de6ee31f779/mzaf_13755854455583478875.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/67/f8/16/67f8164a-bfc2-f29b-e241-800426a968ef/cover_KM0015013_1.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "FEARLESS",
      "artist": "LE SSERAFIM",
      "audio": {
        "itunesId": 1621089608,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2e/e8/40/2ee84088-b80c-28bf-c277-9eaeaae0a8d5/mzaf_10950096593083239512.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/77/c9/7f/77c97fcc-e72d-13e9-2e41-d5c23ceb5e43/196922016622_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "HOT",
      "artist": "SEVENTEEN",
      "audio": {
        "itunesId": 1625952267,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/93/d6/29/93d62983-d0ee-c0c7-54fd-1f9f472a804e/mzaf_5305544015156608816.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/a6/4d/09/a64d09de-064f-1b63-8d13-3006cb0d22aa/196922060847_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Growl",
      "artist": "EXO",
      "audio": {
        "itunesId": 854908245,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/4a/33/5c4a33ea-7ac7-e4f7-3416-7f7f64f2f26f/mzaf_13482719509545056838.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3a/10/77/3a1077bc-cfb4-dc63-eb69-bf8bc7d7245e/asset.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dynamite",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627575419,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/43/06/1e/43061eb6-9052-60da-7e95-aed315c0b34c/mzaf_2639750113226374892.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gee",
      "artist": "Girls' Generation",
      "audio": {
        "itunesId": 854911644,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/e6/bb/04e6bbf7-fb5f-dfde-efea-c1ae60e206f6/mzaf_5800170755931136448.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/18/6e/c6/186ec634-8a11-959d-12f5-47ac99f551ce/asset.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Into the New World",
      "artist": "Girls' Generation",
      "audio": {
        "itunesId": 854927955,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/65/ab/e1/65abe13d-c311-e1a9-5460-6f6449005ab9/mzaf_9309321723130912702.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/96/9b/d8/969bd840-2623-9385-81a6-2ee655e0447a/asset.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tell Me",
      "artist": "Wonder Girls",
      "audio": {
        "itunesId": 1698697000,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/bf/38/94bf3871-23bb-8ace-8c33-24698a68adb0/mzaf_16914621104785353681.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9c/f6/bb/9cf6bb20-1217-299b-795f-dab1a344b450/8804775027727_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "DDU-DU DDU-DU",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1398185834,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/68/fd/98/68fd98ca-f139-5336-df33-b7433105acf1/mzaf_9742795456269820828.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d8/c2/7b/d8c27bd6-8358-5f68-45b2-673bf6baa1fa/BLACKPINK_DIGITAL_SINGLE_IMAGE.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Red Flavor",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1256504651,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8e/81/c7/8e81c706-8234-a843-334d-7f2b24ffe5e6/mzaf_2404903883864962137.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9c/0f/10/9c0f107b-5c6a-eb24-c4f6-74661f5f19db/RV-DIGITAL_COVER.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fantastic Baby",
      "artist": "BIGBANG",
      "audio": {
        "itunesId": 1337452979,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cd/bb/12/cdbb1223-d62d-99be-9c3d-201ff2d263d0/mzaf_18112077062612208211.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/db/ea/1b/dbea1b8e-2196-18a1-317c-2f20f654842e/edit_8806384530001.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Blood Sweat & Tears",
      "artist": "BTS",
      "audio": {
        "itunesId": 1596532481,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c6/38/53/c63853cb-ac99-bcd7-2aae-32c89e75a618/mzaf_13843048239119273956.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/71/43/02/714302d0-a9d6-5d03-4967-c3c2c23df962/8804775073618_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Nobody",
      "artist": "Wonder Girls",
      "audio": {
        "itunesId": 1699171680,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8b/8e/ef/8b8eef3e-ee1e-23ab-951a-fa29f4b70a48/mzaf_11412424461222179962.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4b/6a/5e/4b6a5ed9-be10-aa8f-1140-ceef633a22eb/8804775031021_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Gashina",
      "artist": "SUNMI",
      "audio": {
        "itunesId": 1273937462,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/f1/64/61f16445-5329-d90e-fb43-90d4132e4399/mzaf_14227780221588233007.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/54/59/38/545938d3-50d7-46cd-97c3-d9187aa4e692/cover-.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Spring Day",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627574950,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/9b/be/679bbe52-6932-b636-f8f5-84ec7a054318/mzaf_8438824638252695234.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Up & Down",
      "artist": "EXID",
      "audio": {
        "itunesId": 913346311,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fc/5f/d3/fc5fd37f-dd72-14f7-f105-ca0b803947f5/mzaf_16183886714931036654.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d8/88/96/d88896ec-265a-e8c5-64c9-c6e037418eee/886444819909.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bubble Pop",
      "artist": "HyunA",
      "audio": {
        "itunesId": 1204617849,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/5e/d7/c35ed7e4-3075-f7ad-571c-d414e6b787c7/mzaf_14800328654064860556.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/00/80/79/0080798c-3ff7-8eb0-d8b5-18d55356b897/KPOP_girl_final_1400.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Bubble Pop!"
      ]
    },
    {
      "name": "CROOKED",
      "artist": "G-DRAGON",
      "audio": {
        "itunesId": 1348187176,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/b8/bd/b1b8bd94-cf11-c19e-e844-37e67aeb9580/mzaf_16058930215095460708.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6f/ea/f0/6feaf05d-1c45-a7ac-479e-f294d0ca4b70/8806197910472.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "TT",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555401122,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/46/d2/4746d202-db33-8a12-7b0a-294b7ad8179a/mzaf_3164023858517556590.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0e/c5/67/0ec5678b-9070-ac48-f01d-c8af72b92d01/00602508870064_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Energetic",
      "artist": "Wanna One",
      "audio": {
        "itunesId": 1569744609,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/79/37/95/793795ef-d198-3e67-ccb6-64d69170a403/mzaf_10025913226063511304.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/aa/55/d9/aa55d9a5-b570-464b-2643-f7ee5d3ab3ec/8809534468186_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "DNA",
      "artist": "BTS",
      "audio": {
        "itunesId": 1596529066,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c7/13/e4/c713e4f5-632f-5afd-31dd-2c103af851e1/mzaf_237511262542737989.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/34/a5/93/34a59372-3ebd-ae5f-269d-4c9506864d3f/8804775083280_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Boy With Luv (feat. Halsey)",
      "artist": "BTS",
      "audio": {
        "itunesId": 1599172208,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0b/8d/84/0b8d84e5-5273-ae21-0c6e-591af6097294/mzaf_16252906211188582302.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/40/d4/93/40d493e3-ac9e-1746-8d4c-f380f27c97cb/193483706238_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Boy With Luv"
      ]
    },
    {
      "name": "Cherry Bomb",
      "artist": "NCT 127",
      "audio": {
        "itunesId": 1247335800,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/44/a3/e044a3ad-f25b-84df-7a64-684e43cc4c7d/mzaf_16105634659416769981.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/95/1c/89/951c8962-2d96-d06a-c39d-63a593613c8a/NCT-DIGITAL_COVER.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "How You Like That",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1519364407,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a7/b1/5d/a7b15d5c-e4a6-52e4-8700-15b13b1b9c5d/mzaf_2562596897017350825.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6e/c8/57/6ec857a9-ab4e-d731-a854-0594df54edad/BP_HYLT_DS_4000_4000.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kill This Love",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1458318149,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2d/d3/09/2dd30920-9a52-f451-55cf-a1afb93bce56/mzaf_1716061757220142621.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/01/81/c0/0181c0eb-ae18-a303-a4d0-15ddcc3e92e4/eCover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Magnetic",
      "artist": "ILLIT",
      "audio": {
        "itunesId": 1734500896,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e8/7e/67/e87e6795-4ada-2f65-d562-1fd2a3eddfdf/mzaf_11263458879279601822.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3e/49/1e/3e491e43-4961-21ab-2abe-37fb1c0feb40/196922879227_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "APT.",
      "artist": "ROSÉ & Bruno Mars",
      "audio": {
        "itunesId": 1771105935,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/41/42/70414259-14f5-245e-bd79-93c80401d556/mzaf_8687698460653166345.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/14/66/2d14661b-345b-d0f3-4e86-56ef626e68aa/075679629203.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "APT"
      ]
    },
    {
      "name": "Butter",
      "artist": "BTS",
      "audio": {
        "itunesId": 1598666350,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/02/64/e402646d-4028-7c49-8d56-4442a5bda685/mzaf_13104906049249347549.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/66/28/6c/66286c9f-6bea-4f99-ec15-507b0c95dc04/196006991739_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "As If It's Your Last",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1251249891,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/06/72/3206723c-410f-9612-04b3-cde384fd0738/mzaf_17471377313065427233.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0b/d6/6e/0bd66efc-caba-41e0-7d84-c92e925b1d94/as_if_its_your_last.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "What is Love?",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555390083,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/29/e2/1129e2b9-2d59-c3bf-9242-982aa012cb95/mzaf_2107069738025586373.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7e/41/69/7e4169e8-8358-27ff-66b4-1564ec800abd/00602508875137_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WorkbookMusicCategory6: CategoryMetadata = {
  "name": "Lagu Galau",
  "folder": "lagu-galau",
  "examples": [
    {
      "name": "Dan...",
      "artist": "Sheila On 7",
      "audio": {
        "itunesId": 326500979,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/98/08/f7/9808f7ad-8328-7780-5d22-aa52b878bd45/mzaf_13785359830703877395.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/90/01/6d/mzi.ywjxtlbq.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Terpukau",
      "artist": "Astrid",
      "audio": {
        "itunesId": 739624780,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5f/8c/da/5f8cdad4-4931-540b-0972-ed2ba4f746bd/mzaf_6802763730017568582.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/43/ef/45/43ef4544-c9bd-da12-12b7-1db28e3a837c/886444253567.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hati-Hati di Jalan",
      "artist": "Tulus",
      "audio": {
        "itunesId": 1612164667,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bb/50/cd/bb50cd11-dbbc-f84e-1244-f1b786af7ab4/mzaf_15441108959417505948.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6f/18/10/6f1810e0-2d6a-a456-1362-de607c70408a/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Selamat (Selamat Tinggal) [feat. Audy]",
      "artist": "Virgoun",
      "audio": {
        "itunesId": 1882639916,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/19/c6/12/19c612f1-ab72-6a73-f891-e4b094277727/mzaf_12490979375267254170.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cc/2f/f9/cc2ff98b-fbcc-4bd5-4958-0736273839b3/810009352181_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Selamat (Selamat Tinggal)",
        "Selamat Tinggal"
      ]
    },
    {
      "name": "Kangen",
      "artist": "Dewa 19",
      "audio": {
        "itunesId": 1594602986,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/78/32/bd/7832bd97-72ce-2eb1-4e42-e979be3975b2/mzaf_1951533763365396634.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/39/59/b0/3959b0f9-d9f1-a458-44db-6d1dd2f60a05/190296432903.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Separuh Aku",
      "artist": "Noah",
      "audio": {
        "itunesId": 1753311080,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f4/a4/b6/f4a4b689-ef97-5610-7b0c-e94a55cb5176/mzaf_5694551184519815672.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3f/0b/52/3f0b5222-7709-df06-aa80-83bbf7225779/24UMGIM29039.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rahasia Hati",
      "artist": "Nidji",
      "audio": {
        "itunesId": 1753304708,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/24/f5/3e/24f53e95-669b-4c86-b980-58e8dc4def4c/mzaf_3830427477960251928.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9d/6b/5c/9d6b5c0b-81b6-e3c7-fa56-1fd59188cbdd/24UMGIM29040.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Serba Salah",
      "artist": "Raisa",
      "audio": {
        "itunesId": 1509860096,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d8/8e/06/d88e0644-77b7-59ad-46f7-20e2f0609cda/mzaf_16273269017835351674.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/68/c4/34/68c434f3-8687-b10b-bca9-3d515e9f719d/20UMGIM28437.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Galau",
      "artist": "Yovie & Nuno",
      "audio": {
        "itunesId": 512308519,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7f/bd/c0/7fbdc0be-b00f-4863-2567-fececd22ff5f/mzaf_15517013607102551368.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/c3/b2/00/c3b20030-10ea-196b-3979-58df6b0427f5/886443405554.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Untuk Apa",
      "artist": "Maudy Ayunda",
      "audio": {
        "itunesId": 1846622146,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/67/cc/7a67ccc6-fad3-7d96-c58d-8b3a89298fec/mzaf_9826683497085312123.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/62/d2/5b/62d25bd3-5c05-3f73-4e63-17c391d01d40/25UM1IM02777.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bila Kau Tak Disampingku",
      "artist": "Sheila On 7",
      "audio": {
        "itunesId": 472229094,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/a6/d8/d6a6d8b4-15c8-8b16-4559-785b042a5e67/mzaf_5371753530393862462.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/ce/e0/61/mzi.jgqtztab.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mendua",
      "artist": "Astrid",
      "audio": {
        "itunesId": 479512066,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/f9/d1/6a/f9d16a10-68f7-5ee7-d9bb-1324e2a112df/mzaf_10632435782722369584.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/61/f5/46/mzi.rpysyrtm.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bila",
      "artist": "Raisa",
      "audio": {
        "itunesId": 1815548905,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2b/77/59/2b77594c-8cc6-c252-9f90-d4be3af9d30d/mzaf_11665507368448228605.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/c5/de/e3c5dec9-330c-22d0-6671-42bed632f5b2/25UMGIM58920.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tak Sanggup Lagi",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1832670150,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/07/d5/df07d57b-aff8-fea9-3729-67f9ff435fc6/mzaf_5656381630224236093.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/50/c9/fa/50c9fa24-fb9f-8a00-83de-9e895b60e706/25UM1IM00556.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Firasat",
      "artist": "Marcell",
      "audio": {
        "itunesId": 271956456,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d2/4d/87/d24d8711-568d-da5d-d494-60f9b89895ce/mzaf_13799191583343171157.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/55/b9/84/55b984a0-9884-8be6-15f7-b351d81c72ec/5050466946225.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tetap Bukan Kamu (feat. Rony Parulian)",
      "artist": "Raisa",
      "audio": {
        "itunesId": 1815549469,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/59/7c/0d/597c0d07-3de9-61e3-1c94-44942c8048c5/mzaf_15049342348540324585.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/c5/de/e3c5dec9-330c-22d0-6671-42bed632f5b2/25UMGIM58920.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Tetap Bukan Kamu"
      ]
    },
    {
      "name": "Apalah (Arti Menunggu)",
      "artist": "Raisa",
      "audio": {
        "itunesId": 1509860105,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f5/69/c7/f569c7f1-c0b7-2e28-b3ae-805a41152c4d/mzaf_114142136019560439.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/68/c4/34/68c434f3-8687-b10b-bca9-3d515e9f719d/20UMGIM28437.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Apalah",
        "Arti Menunggu"
      ]
    },
    {
      "name": "Terbaik Untukmu",
      "artist": "Tangga",
      "audio": {
        "itunesId": 326506076,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/bb/81/55bb81e5-f8ea-95fc-854d-a9fd8b064608/mzaf_358993792495158010.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/12/87/0d/mzi.yfdkgyhl.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tetap Dalam Jiwa",
      "artist": "Isyana Sarasvati",
      "audio": {
        "itunesId": 974669079,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/04/aa/41/04aa414b-008f-fae9-8774-b66abefd6130/mzaf_4894512703156736514.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/3a/3c/38/3a3c3896-97db-033e-6a32-0c0296510bd7/886445148213.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Aku Yang Tersakiti",
      "artist": "Judika",
      "audio": {
        "itunesId": 380467544,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/dd/3f/3c/dd3f3c31-fc8a-95bb-76bd-2dea151b3e07/mzaf_16785527166809115905.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/44/5d/f4/445df40d-1088-f56e-21b1-f7fd15984510/mzi.mwosaxyx.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Manusia Biasa (CLB)",
      "artist": "Yovie & Nuno",
      "audio": {
        "itunesId": 387958222,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/49/35/7d/49357d66-a033-e6a4-db9a-e5f445da525b/mzaf_2453588617092132116.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/f8/1b/e1/mzi.rxgdqvtp.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dunia Yang Nanti",
      "artist": "Raim Laode",
      "audio": {
        "itunesId": 6762495387,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/31/bb/7531bb82-777d-67f1-9833-99be4c646fb0/mzaf_6862810624610418487.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/da/83/87da8377-ecbc-b53f-9719-7fab3092fe80/3589989.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "kota ini tak sama tanpamu",
      "artist": "Nadhif Basalamah",
      "audio": {
        "itunesId": 1820142190,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2b/d8/ae/2bd8ae14-f573-9cf6-6174-a97635ae4087/mzaf_760508910811340009.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9c/56/76/9c567682-493a-1063-d424-14232fea7828/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Riuh",
      "artist": "Mario G klau & Grace Kaitlin",
      "audio": {
        "itunesId": 6803918406,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/18/ef/82/18ef8271-c972-0a0e-c37a-bcc5e48205d5/mzaf_1029466810927714391.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/fe/c7/19/fec71930-79d2-9f7e-cfb8-e9790dc29bad/196874721582.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Senyum Pada Sepi",
      "artist": "Aruma",
      "audio": {
        "itunesId": 6802625830,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/05/ed/1d05ed37-da9d-4363-7df8-d5655228e675/mzaf_2394596462702309874.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b7/28/62/b728622e-4098-6ebf-6acc-7c38d9830e38/196874696637.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lantas",
      "artist": "Juicy Luicy",
      "audio": {
        "itunesId": 1526601837,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/5f/22/ad5f225d-eb9f-5707-ef3b-a38b42911483/mzaf_17135767829519964169.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/11/1d/3b/111d3be7-b957-98bf-69b8-49fedbfd74bc/192641542428_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dirimu Yang Dulu",
      "artist": "Anggis Devaki",
      "audio": {
        "itunesId": 1781218915,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/b3/96/44b39649-960e-b80d-7962-53f42fb2c0d8/mzaf_17153391641671719123.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5f/ea/79/5fea79ed-f1af-50e1-cf89-a04a0f36c3da/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pesan Terakhir",
      "artist": "Lyodra",
      "audio": {
        "itunesId": 1575730129,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e5/39/1c/e5391c7b-b92c-7ce0-5fe8-b3115fa6933a/mzaf_5635026938220547257.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/5f/4f/68/5f4f6824-86e0-0efa-a2c9-9fbd104b0470/21UMGIM62551.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tarik Ulur",
      "artist": "Mario G klau",
      "audio": {
        "itunesId": 6767959589,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/d6/6f/43d66f6c-4f8f-94be-b70e-83e24f234db1/mzaf_11724492241744823142.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e5/f0/8f/e5f08f47-4062-ace1-badb-3c8fc6ce588b/196874382646.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Akhir Cerita Cinta",
      "artist": "Glenn Fredly",
      "audio": {
        "itunesId": 326616213,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/26/e3/f526e377-d317-7d70-3ac4-b44fded4e3a3/mzaf_11697259900260147826.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/78/b1/bd/78b1bd53-0567-dc0d-8d88-bbd15261a288/mzi.umwrfzzq.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Datang Tepat Waktu",
      "artist": "Meiska",
      "audio": {
        "itunesId": 1820104599,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/f3/28/99f32849-4c6b-f6f2-eea2-c0eb43b872e3/mzaf_16971338624211442987.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e4/b8/02/e4b80267-d6a5-41f1-45a6-bba1ff8d4be4/196873276847.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Keras Kepala",
      "artist": "Meiska",
      "audio": {
        "itunesId": 1755517036,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3a/50/74/3a50744a-0f1d-9bd5-0a30-43c68023a856/mzaf_7467821891824920488.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b3/b6/03/b3b6038c-f643-86c5-2bc7-07c73a684363/196872251586.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sial",
      "artist": "Mahalini",
      "audio": {
        "itunesId": 1667204896,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/91/80/9d/91809d97-35d2-8531-cf14-fad1b9350d83/mzaf_13487711256406210167.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/ee/3c/96/ee3c9611-4be3-c95d-831a-1b85048c545f/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Melawan Restu",
      "artist": "Mahalini",
      "audio": {
        "itunesId": 1557456160,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/69/92/b7/6992b714-6257-6d4e-d458-04f18cd6e66d/mzaf_17987547225549782361.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a7/9e/bd/a79ebd67-f79d-b5ea-c305-8463b06d206a/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bohongi Hati",
      "artist": "Mahalini",
      "audio": {
        "itunesId": 1667239989,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/5f/ea/a35fea54-f0bb-ab77-11a2-62629b0129e1/mzaf_17155523010205553652.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b8/fa/ef/b8faef78-86ca-5652-4c95-aa680a7a3427/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tak Ingin Usai",
      "artist": "Keisya Levronka",
      "audio": {
        "itunesId": 1622350712,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/72/1e/92721efc-3297-7a35-61e3-870f648e9ef4/mzaf_14911265787430789012.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b7/84/b9/b784b951-965e-d98d-cc3a-2ee71d5881a5/22UMGIM47246.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Merasa Indah",
      "artist": "Tiara Andini",
      "audio": {
        "itunesId": 1599451551,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/10/6a/22/106a2257-a266-307a-9ee8-c89774427e4a/mzaf_13198026841925520306.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b2/3e/83/b23e83c3-2abf-28ec-3d04-f51d96ae5284/21UM1IM53102.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Usai",
      "artist": "Tiara Andini",
      "audio": {
        "itunesId": 1655087424,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/f6/d4/2ff6d4e9-dd12-1cf9-8ec3-d6a5217524da/mzaf_18338659697855329596.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/1a/70/b1/1a70b1e2-301f-2630-1e71-51501f21f8f8/22UM1IM23490.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Janji Setia",
      "artist": "Tiara Andini",
      "audio": {
        "itunesId": 1599451562,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ed/ab/c7/edabc738-128e-6f5f-56b6-5eb94f55c43a/mzaf_3247583891541530542.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b2/3e/83/b23e83c3-2abf-28ec-3d04-f51d96ae5284/21UM1IM53102.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Rumah Singgah",
      "artist": "Fabio Asher",
      "audio": {
        "itunesId": 1861881989,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/9c/c1/679cc1e8-2dc2-50be-4bb7-bdb8a6870f2c/mzaf_17554884986046127069.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/18/ae/9b/18ae9b34-634a-ce37-6ae6-1cb9e0c5d9c3/6169.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sialan",
      "artist": "Adrian Khalif & Juicy Luicy",
      "audio": {
        "itunesId": 1669413658,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2e/72/58/2e72589f-5d91-2282-5df1-0ae57fcee81c/mzaf_4757615188347112787.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/16/a8/18/16a81850-ca96-0927-a46d-0d9af767006c/196922358449_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pupus",
      "artist": "Dewa 19",
      "audio": {
        "itunesId": 533699938,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3c/29/d7/3c29d717-d278-5b60-6921-c5ea24078c79/mzaf_2049185774083886456.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/47/e3/10/47e310f4-f7e5-3d7e-b23f-d058810765e4/dewa_cintailah_cinta.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Satu Bulan",
      "artist": "Bernadya",
      "audio": {
        "itunesId": 1692125490,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/12/9a/78/129a78bb-9c6f-75dc-fc5d-877a19e8c0bf/mzaf_8421330473577576783.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d8/bb/8c/d8bb8c81-ddb9-e427-a18b-c385afae12c2/23UMGIM65225.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Untungnya, Hidup Harus Tetap Berjalan",
      "artist": "Bernadya",
      "audio": {
        "itunesId": 1749877048,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/49/ff/48/49ff48c0-c632-7fdd-2e15-2879a6a9e51e/mzaf_815192612749261657.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9c/9f/80/9c9f80d1-cb53-db64-9bca-03f06cd1000c/24UMGIM57224.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tak Segampang Itu",
      "artist": "Anggi Marito",
      "audio": {
        "itunesId": 1655502819,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/da/1f/93/da1f93b4-b2ca-5624-8cba-da0f1f123eed/mzaf_1374587696112479353.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/59/b4/b8/59b4b872-6c07-242b-4a46-dffd4aa22f77/22UM1IM34409.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Jangan Paksa Rindu (Beda)",
      "artist": "Ifan Seventeen",
      "audio": {
        "itunesId": 1861812604,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f1/50/27/f1502731-2520-207b-b0e1-b4e44208bf47/mzaf_11165160723302184822.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/10/30/5f/10305f1e-83dd-3879-d626-ccc37303f01b/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bahagia Lagi",
      "artist": "Piche Kota",
      "audio": {
        "itunesId": 1844582644,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/77/f1/3777f10c-ec53-cc15-d36c-9f6b0809e877/mzaf_11900891544933171228.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0e/85/cf/0e85cf8d-7748-9044-0e7c-ea8a88efe3e4/25UM1IM53003.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Serana",
      "artist": "For Revenge",
      "audio": {
        "itunesId": 1632620145,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/07/a8/ff07a88b-3b23-9f2b-d0ca-33772266e308/mzaf_12056188825143834666.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/1a/39/28/1a39285a-b5fa-5fe1-b2a9-6b6e804b930d/cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Terbelah Jadi Dua",
      "artist": "Gloria Jessica & Ade Govinda",
      "audio": {
        "itunesId": 1889120760,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c8/48/b9/c848b9c4-25b4-8c80-9f43-23e855ad925f/mzaf_258376326209799772.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9e/6b/15/9e6b15a3-1c26-4637-c4e0-c68b4d993a3c/Gloria_Jessica_Ade_Govinda_-_Terbelah_Jadi_Dua_3000px.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Titik Nadir (feat. Monita Tahalea)",
      "artist": "Kahitna",
      "audio": {
        "itunesId": 1814569054,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/a4/dd/39a4ddf4-2fb7-2bc9-d6ac-1611242c93e1/mzaf_196854705491700853.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e7/f0/0c/e7f00c5b-7e92-7206-2b33-b4510559e9fa/25UMGIM70932.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Titik Nadir"
      ]
    },
    {
      "name": "Iqro'",
      "artist": "Raim Laode",
      "audio": {
        "itunesId": 1875871278,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/33/94/07/3394075f-3def-721b-0d50-bdd91714e97e/mzaf_17153796042547154909.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/99/3a/ca/993aca2e-32b9-0304-4446-a23da44a13d7/326772.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Pergilah Kau",
      "artist": "Sherina Munaf",
      "audio": {
        "itunesId": 1829897693,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/ee/79/75ee79b9-bcd1-5f7d-624b-db473b289505/mzaf_4913058716341822693.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9d/54/f9/9d54f9ca-44ee-0466-01e2-0782e421d72c/25UM1IM02206.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Laksana Surgaku",
      "artist": "Dudy Oris & Krishna Balagita",
      "audio": {
        "itunesId": 1830133125,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/59/0a/d2590ab0-de38-c111-c98f-84a261102879/mzaf_903271752427245132.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d8/35/f6/d835f665-abc5-99cf-3ea9-875c61676256/25UM1IM03310.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tampar",
      "artist": "Juicy Luicy",
      "audio": {
        "itunesId": 1615700927,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/df/98/29/df982986-2984-046e-1bd1-1d7559db4061/mzaf_7196604935950892878.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c1/97/e2/c197e2d2-a9f4-fd0f-f670-de2f88f96879/192641986017_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ku Dengannya Kau Dengan Dia",
      "artist": "Afgan",
      "audio": {
        "itunesId": 1823660989,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a0/67/09/a06709dd-816c-26b7-0505-e97520bfe699/mzaf_1304970732241649024.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/14/4b/f0144bd4-7737-377f-71b6-fb14d8e01492/25UMGIM89613.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Saat Terakhir",
      "artist": "ST12",
      "audio": {
        "itunesId": 1827897850,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/61/0f/70610ff9-29fa-0825-3add-38b90518f9ec/mzaf_17863645444299835081.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/98/cf/f598cf3b-b375-d983-7b49-f07d12d19b9a/25UMGIM90600.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Terendap Laraku",
      "artist": "Naff",
      "audio": {
        "itunesId": 1853511988,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e2/be/ad/e2beadea-b9aa-d8a1-dfb0-8ecf8fe63871/mzaf_9116703747790733846.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4a/9e/31/4a9e313c-4935-0972-adc9-7a96fde32f7f/25UMGIM94996.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tanpa Bicara",
      "artist": "Rizwan Fadilah",
      "audio": {
        "itunesId": 1756230635,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/74/5a/14745aef-11af-0e50-9e98-e73379ef700a/mzaf_14786472171917929675.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bc/96/bc/bc96bc45-f090-deae-8257-fd5d3ef01c49/24UMGIM73397.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kisah Galau",
      "artist": "Dudy Oris & Krishna Balagita",
      "audio": {
        "itunesId": 1830133126,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/30/ec/0b/30ec0bb8-1f71-db54-76fb-062e67ee4157/mzaf_1796487743820925983.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d8/35/f6/d835f665-abc5-99cf-3ea9-875c61676256/25UM1IM03310.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hampa",
      "artist": "Ari Lasso",
      "audio": {
        "itunesId": 533696385,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/50/30/49/503049cb-377d-5133-fec4-0f1483d33f91/mzaf_3027243527706992747.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/0a/90/29/0a9029cd-1760-5bac-67eb-a488972d24e1/ari_lasso_keseimbangan.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const WhatsAppStickerCategory: CategoryMetadata = {
  "name": "Finish That WhatsApp Sticker!",
  "folder": "finish-that-whatsapp-sticker",
  "examples": [
    {
      "name": "LANGIT",
      "image": "001.webp",
      "alternatives": []
    },
    {
      "name": "BOONG",
      "image": "002.webp",
      "alternatives": [
        "bohong"
      ]
    },
    {
      "name": "WET",
      "image": "003.webp",
      "alternatives": []
    },
    {
      "name": "KESABARAN",
      "image": "004.webp",
      "alternatives": []
    },
    {
      "name": "CANDAANMU",
      "image": "005.webp",
      "alternatives": [
        "candaan mu"
      ]
    },
    {
      "name": "MALAS",
      "image": "006.webp",
      "alternatives": []
    },
    {
      "name": "ADMIN",
      "image": "007.webp",
      "alternatives": []
    },
    {
      "name": "GELAK TAWA",
      "image": "008.webp",
      "alternatives": []
    },
    {
      "name": "GUUD",
      "image": "009.webp",
      "alternatives": [
        "good"
      ]
    },
    {
      "name": "JOMBLO",
      "image": "010.webp",
      "alternatives": []
    },
    {
      "name": "KOPI",
      "image": "011.webp",
      "alternatives": []
    },
    {
      "name": "KEBODOHAN",
      "image": "012.webp",
      "alternatives": []
    },
    {
      "name": "DUNGU",
      "image": "013.webp",
      "alternatives": []
    },
    {
      "name": "KUDA-KUDAAN",
      "image": "014.webp",
      "alternatives": [
        "kuda kudaan",
        "kudakudaan"
      ]
    },
    {
      "name": "SELFI",
      "image": "015.webp",
      "alternatives": [
        "selfie"
      ]
    },
    {
      "name": "NGOPI",
      "image": "016.webp",
      "alternatives": []
    },
    {
      "name": "BIBIR",
      "image": "017.webp",
      "alternatives": []
    },
    {
      "name": "KIDS",
      "image": "018.webp",
      "alternatives": []
    },
    {
      "name": "BAPAK",
      "image": "019.webp",
      "alternatives": []
    },
    {
      "name": "KULKUL",
      "image": "020.webp",
      "alternatives": [
        "kul kul"
      ]
    },
    {
      "name": "LUCU",
      "image": "021.webp",
      "alternatives": []
    },
    {
      "name": "PARANI",
      "image": "022.webp",
      "alternatives": []
    },
    {
      "name": "DISLIKE",
      "image": "023.webp",
      "alternatives": []
    },
    {
      "name": "PANTAT",
      "image": "024.webp",
      "alternatives": []
    },
    {
      "name": "EAKK",
      "image": "025.webp",
      "alternatives": [
        "eak"
      ]
    },
    {
      "name": "BAHAYA",
      "image": "026.webp",
      "alternatives": []
    },
    {
      "name": "LIAT",
      "image": "027.webp",
      "alternatives": [
        "lihat"
      ]
    },
    {
      "name": "DOKTER",
      "image": "028.webp",
      "alternatives": []
    },
    {
      "name": "SATU",
      "image": "029.webp",
      "alternatives": []
    },
    {
      "name": "GUE",
      "image": "030.webp",
      "alternatives": [
        "gw",
        "gua"
      ]
    },
    {
      "name": "PALSU",
      "image": "031.webp",
      "alternatives": []
    },
    {
      "name": "LOKASI",
      "image": "032.webp",
      "alternatives": []
    },
    {
      "name": "MANDE",
      "image": "033.webp",
      "alternatives": []
    },
    {
      "name": "TUMBANG",
      "image": "034.webp",
      "alternatives": []
    },
    {
      "name": "OTOT",
      "image": "035.webp",
      "alternatives": []
    },
    {
      "name": "SALTING",
      "image": "036.webp",
      "alternatives": []
    },
    {
      "name": "IBLIS",
      "image": "037.webp",
      "alternatives": []
    },
    {
      "name": "SANGKA",
      "image": "038.webp",
      "alternatives": []
    },
    {
      "name": "MENATAP",
      "image": "039.webp",
      "alternatives": []
    },
    {
      "name": "MENANGGAPI",
      "image": "040.webp",
      "alternatives": []
    },
    {
      "name": "MEMBER",
      "image": "041.webp",
      "alternatives": []
    },
    {
      "name": "MABAR",
      "image": "042.webp",
      "alternatives": []
    },
    {
      "name": "MENTAL",
      "image": "043.webp",
      "alternatives": []
    },
    {
      "name": "SOPAN",
      "image": "044.webp",
      "alternatives": []
    },
    {
      "name": "MUAK",
      "image": "045.webp",
      "alternatives": []
    },
    {
      "name": "ANTUM",
      "image": "046.webp",
      "alternatives": []
    },
    {
      "name": "BECANDA",
      "image": "047.webp",
      "alternatives": [
        "bercanda"
      ]
    },
    {
      "name": "MURKA",
      "image": "048.webp",
      "alternatives": []
    },
    {
      "name": "BERKUALITAS",
      "image": "049.webp",
      "alternatives": []
    },
    {
      "name": "SAJA",
      "image": "050.webp",
      "alternatives": []
    },
    {
      "name": "DAYA",
      "image": "051.webp",
      "alternatives": []
    },
    {
      "name": "KTIR",
      "image": "052.webp",
      "alternatives": [
        "ketir"
      ]
    },
    {
      "name": "GLEDEK",
      "image": "053.webp",
      "alternatives": []
    },
    {
      "name": "PEKA",
      "image": "054.webp",
      "alternatives": []
    },
    {
      "name": "GANJAR",
      "image": "055.webp",
      "alternatives": []
    },
    {
      "name": "KEPELESET",
      "image": "056.webp",
      "alternatives": [
        "kepeleset"
      ]
    },
    {
      "name": "COOK",
      "image": "057.webp",
      "alternatives": []
    },
    {
      "name": "NGELAWAK",
      "image": "058.webp",
      "alternatives": []
    },
    {
      "name": "AWAM",
      "image": "059.webp",
      "alternatives": []
    },
    {
      "name": "AKAL SEHAT",
      "image": "060.webp",
      "alternatives": []
    }
  ]
};

const GenZStarsCategory: CategoryMetadata = {
  name: "Name That Gen Z Star!",
  folder: "name-that-gen-z-star",
  examples: [
  {
    "name": "NIKI",
    "image": "01_niki.jpg",
    "alternatives": [
      "Nicole Zefanya",
      "Niki Zefanya"
    ]
  },
  {
    "name": "Rich Brian",
    "image": "02_rich_brian.png",
    "alternatives": [
      "Rich Chigga",
      "Brian Imanuel"
    ]
  },
  {
    "name": "Mahalini",
    "image": "03_mahalini.png",
    "alternatives": [
      "Mahalini Raharja"
    ]
  },
  {
    "name": "Lyodra",
    "image": "04_lyodra.jpg",
    "alternatives": [
      "Lyodra Ginting"
    ]
  },
  {
    "name": "Tiara Andini",
    "image": "05_tiara_andini.jpg",
    "alternatives": []
  },
  {
    "name": "Ziva Magnolya",
    "image": "06_ziva_magnolya.jpg",
    "alternatives": []
  },
  {
    "name": "Keisya Levronka",
    "image": "07_keisya_levronka.png",
    "alternatives": []
  },
  {
    "name": "Nadin Amizah",
    "image": "08_nadin_amizah.jpg",
    "alternatives": []
  },
  {
    "name": "Bernadya",
    "image": "09_bernadya.jpg",
    "alternatives": []
  },
  {
    "name": "Iqbaal Ramadhan",
    "image": "10_iqbaal_ramadhan.jpg",
    "alternatives": [
      "Iqbaal"
    ]
  },
  {
    "name": "Angga Yunanda",
    "image": "11_angga_yunanda.png",
    "alternatives": []
  },
  {
    "name": "Syifa Hadju",
    "image": "12_syifa_hadju.png",
    "alternatives": []
  },
  {
    "name": "Adhisty Zara",
    "image": "13_adhisty_zara.jpg",
    "alternatives": [
      "Zara JKT48",
      "Zara"
    ]
  },
  {
    "name": "Beby Tsabina",
    "image": "14_beby_tsabina.png",
    "alternatives": []
  },
  {
    "name": "Jefri Nichol",
    "image": "15_jefri_nichol.png",
    "alternatives": []
  },
  {
    "name": "Amanda Manopo",
    "image": "16_amanda_manopo.jpg",
    "alternatives": []
  },
  {
    "name": "Fuji Utami",
    "image": "17_fuji_utami.jpg",
    "alternatives": [
      "Fuji",
      "Fujianti Utami"
    ]
  },
  {
    "name": "Freya JKT48",
    "image": "18_freya_jkt48.jpg",
    "alternatives": [
      "Freya",
      "Freya Jayawardana"
    ]
  },
  {
    "name": "Billie Eilish",
    "image": "19_billie_eilish.jpg",
    "alternatives": []
  },
  {
    "name": "Olivia Rodrigo",
    "image": "20_olivia_rodrigo.jpg",
    "alternatives": []
  },
  {
    "name": "Sabrina Carpenter",
    "image": "21_sabrina_carpenter.jpg",
    "alternatives": []
  },
  {
    "name": "Tate McRae",
    "image": "22_tate_mcrae.jpg",
    "alternatives": []
  },
  {
    "name": "Gracie Abrams",
    "image": "23_gracie_abrams.jpg",
    "alternatives": []
  },
  {
    "name": "Chappell Roan",
    "image": "24_chappell_roan.jpg",
    "alternatives": []
  },
  {
    "name": "Madison Beer",
    "image": "25_madison_beer.jpg",
    "alternatives": []
  },
  {
    "name": "Conan Gray",
    "image": "26_conan_gray.jpg",
    "alternatives": []
  },
  {
    "name": "Benson Boone",
    "image": "27_benson_boone.png",
    "alternatives": []
  },
  {
    "name": "Camila Cabello",
    "image": "28_camila_cabello.jpg",
    "alternatives": []
  },
  {
    "name": "Shawn Mendes",
    "image": "29_shawn_mendes.jpg",
    "alternatives": []
  },
  {
    "name": "Lil Nas X",
    "image": "30_lil_nas_x.jpg",
    "alternatives": []
  },
  {
    "name": "Tyla",
    "image": "31_tyla.png",
    "alternatives": []
  },
  {
    "name": "Zara Larsson",
    "image": "32_zara_larsson.jpg",
    "alternatives": []
  },
  {
    "name": "The Kid LAROI",
    "image": "33_the_kid_laroi.png",
    "alternatives": [
      "Kid Laroi"
    ]
  },
  {
    "name": "Addison Rae",
    "image": "34_addison_rae.jpg",
    "alternatives": []
  },
  {
    "name": "Jenna Ortega",
    "image": "35_jenna_ortega.jpg",
    "alternatives": []
  },
  {
    "name": "Millie Bobby Brown",
    "image": "36_millie_bobby_brown.jpg",
    "alternatives": []
  },
  {
    "name": "Sadie Sink",
    "image": "37_sadie_sink.jpg",
    "alternatives": []
  },
  {
    "name": "Finn Wolfhard",
    "image": "38_finn_wolfhard.jpg",
    "alternatives": []
  },
  {
    "name": "Jacob Elordi",
    "image": "39_jacob_elordi.png",
    "alternatives": []
  },
  {
    "name": "Sydney Sweeney",
    "image": "40_sydney_sweeney.jpg",
    "alternatives": []
  },
  {
    "name": "Hunter Schafer",
    "image": "41_hunter_schafer.jpg",
    "alternatives": []
  },
  {
    "name": "Joey King",
    "image": "42_joey_king.jpg",
    "alternatives": []
  },
  {
    "name": "Chloë Grace Moretz",
    "image": "43_chloe_grace_moretz.jpg",
    "alternatives": [
      "Chloe Grace Moretz",
      "Chloe Moretz"
    ]
  },
  {
    "name": "Elle Fanning",
    "image": "44_elle_fanning.jpg",
    "alternatives": []
  },
  {
    "name": "Maya Hawke",
    "image": "45_maya_hawke.jpg",
    "alternatives": []
  },
  {
    "name": "Emma Myers",
    "image": "46_emma_myers.png",
    "alternatives": []
  },
  {
    "name": "Lisa BLACKPINK",
    "image": "47_lisa_blackpink.jpg",
    "alternatives": [
      "Lisa",
      "Lalisa Manobal"
    ]
  },
  {
    "name": "Rosé BLACKPINK",
    "image": "48_rose_blackpink.jpg",
    "alternatives": [
      "Rosé",
      "Rose",
      "Roseanne Park"
    ]
  },
  {
    "name": "Jungkook BTS",
    "image": "49_jungkook_bts.jpg",
    "alternatives": [
      "Jungkook",
      "Jung Kook",
      "Jeon Jungkook"
    ]
  },
  {
    "name": "Jang Wonyoung",
    "image": "50_jang_wonyoung.jpg",
    "alternatives": [
      "Wonyoung",
      "Jang Won-young"
    ]
  },
  {
    "name": "Karina aespa",
    "image": "51_karina_aespa.jpg",
    "alternatives": [
      "Karina",
      "Yoo Jimin"
    ]
  },
  {
    "name": "Cha Eun-woo",
    "image": "52_cha_eun_woo.jpg",
    "alternatives": [
      "Cha Eunwoo",
      "Eunwoo",
      "Lee Dong-min"
    ]
  },
  {
    "name": "Felix Stray Kids",
    "image": "53_felix_stray_kids.png",
    "alternatives": [
      "Felix",
      "Lee Felix"
    ]
  },
  {
    "name": "Hyunjin Stray Kids",
    "image": "54_hyunjin_stray_kids.png",
    "alternatives": [
      "Hyunjin",
      "Hwang Hyunjin"
    ]
  },
  {
    "name": "Bang Chan",
    "image": "55_bang_chan.jpg",
    "alternatives": [
      "Bangchan",
      "Christopher Bang"
    ]
  },
  {
    "name": "Jihyo TWICE",
    "image": "56_jihyo_twice.jpg",
    "alternatives": [
      "Jihyo",
      "Park Jihyo"
    ]
  },
  {
    "name": "Mingyu SEVENTEEN",
    "image": "57_mingyu_seventeen.jpg",
    "alternatives": [
      "Mingyu",
      "Kim Mingyu"
    ]
  },
  {
    "name": "Hanni",
    "image": "58_hanni.jpg",
    "alternatives": [
      "Hanni Pham",
      "Pham Hanni"
    ]
  },
  {
    "name": "Bright Vachirawit",
    "image": "59_bright_vachirawit.jpg",
    "alternatives": [
      "Bright",
      "Vachirawit Chivaaree"
    ]
  },
  {
    "name": "Win Metawin",
    "image": "60_win_metawin.jpg",
    "alternatives": [
      "Win",
      "Metawin Opas-iamkajorn"
    ]
  }
],
};

const KPopIdolCowoCategory: CategoryMetadata = {
  "name": "Guess the Male K-Pop Idol",
  "folder": "tebak-idol-k-pop-cowo",
  "examples": [
    {
      "name": "RM",
      "image": "001.jpg",
      "alternatives": [
        "Kim Namjoon",
        "Kim Nam-joon",
        "Namjoon",
        "Nam-joon",
        "알엠",
        "김남준"
      ]
    },
    {
      "name": "Jin",
      "image": "002.jpg",
      "alternatives": [
        "Kim Seokjin",
        "Kim Seok-jin",
        "Seokjin",
        "Seok-jin",
        "진",
        "김석진"
      ]
    },
    {
      "name": "Suga",
      "image": "003.jpg",
      "alternatives": [
        "Min Yoongi",
        "Min Yoon-gi",
        "Yoongi",
        "Yoon-gi",
        "Agust D",
        "슈가",
        "민윤기"
      ]
    },
    {
      "name": "J-Hope",
      "image": "004.jpg",
      "alternatives": [
        "Jhope",
        "J Hope",
        "J-Hop",
        "Jung Hoseok",
        "Jung Ho-seok",
        "Hoseok",
        "제이홉",
        "정호석"
      ]
    },
    {
      "name": "Jimin",
      "image": "005.jpg",
      "alternatives": [
        "Park Jimin",
        "Park Ji-min",
        "지민",
        "박지민"
      ]
    },
    {
      "name": "V",
      "image": "006.jpg",
      "alternatives": [
        "Kim Taehyung",
        "Kim Tae-hyung",
        "Taehyung",
        "Tae-hyung",
        "뷔",
        "김태형"
      ]
    },
    {
      "name": "Jungkook",
      "image": "007.jpg",
      "alternatives": [
        "Jung Kook",
        "Jungkookie",
        "Jeon Jungkook",
        "Jeon Jung-kook",
        "전정국"
      ]
    },
    {
      "name": "Baekhyun",
      "image": "008.jpg",
      "alternatives": [
        "Byun Baekhyun",
        "Byun Baek-hyun",
        "백현",
        "변백현"
      ]
    },
    {
      "name": "Chanyeol",
      "image": "009.jpg",
      "alternatives": [
        "Park Chanyeol",
        "Park Chan-yeol",
        "찬열",
        "박찬열"
      ]
    },
    {
      "name": "Kai",
      "image": "010.jpg",
      "alternatives": [
        "Kim Jongin",
        "Kim Jong-in",
        "Jongin",
        "Jong-in",
        "카이",
        "김종인"
      ]
    },
    {
      "name": "Sehun",
      "image": "011.jpg",
      "alternatives": [
        "Oh Sehun",
        "Oh Se-hun",
        "세훈",
        "오세훈"
      ]
    },
    {
      "name": "Suho",
      "image": "012.jpg",
      "alternatives": [
        "Kim Junmyeon",
        "Kim Jun-myeon",
        "Junmyeon",
        "Joonmyun",
        "수호",
        "김준면"
      ]
    },
    {
      "name": "S.Coups",
      "image": "013.jpg",
      "alternatives": [
        "SCoups",
        "S Coups",
        "S.Coup",
        "Seungcheol",
        "Choi Seungcheol",
        "Choi Seung-cheol",
        "에스쿱스",
        "최승철"
      ]
    },
    {
      "name": "Hoshi",
      "image": "014.jpg",
      "alternatives": [
        "Kwon Soonyoung",
        "Kwon Soon-young",
        "Soonyoung",
        "Soon-young",
        "호시",
        "권순영"
      ]
    },
    {
      "name": "Mingyu",
      "image": "015.jpg",
      "alternatives": [
        "Kim Mingyu",
        "Kim Min-gyu",
        "민규",
        "김민규"
      ]
    },
    {
      "name": "DK",
      "image": "016.jpg",
      "alternatives": [
        "Dokyeom",
        "Lee Seokmin",
        "Lee Seok-min",
        "Seokmin",
        "도겸",
        "이석민",
        "디케이"
      ]
    },
    {
      "name": "Vernon",
      "image": "017.jpg",
      "alternatives": [
        "Hansol Vernon Chwe",
        "Vernon Chwe",
        "Chwe Hansol",
        "Hansol",
        "버논",
        "최한솔"
      ]
    },
    {
      "name": "Wonwoo",
      "image": "018.jpg",
      "alternatives": [
        "Jeon Wonwoo",
        "Jeon Won-woo",
        "원우",
        "전원우"
      ]
    },
    {
      "name": "Bang Chan",
      "image": "019.jpg",
      "alternatives": [
        "Bangchan",
        "Christopher Bang",
        "Bang Christopher Chan",
        "CB97",
        "방찬",
        "방찬영"
      ]
    },
    {
      "name": "Hyunjin",
      "image": "020.jpg",
      "alternatives": [
        "Hwang Hyunjin",
        "Hwang Hyun-jin",
        "현진",
        "황현진"
      ]
    },
    {
      "name": "Han",
      "image": "021.jpg",
      "alternatives": [
        "Han Jisung",
        "Han Ji-sung",
        "Jisung",
        "Ji-sung",
        "한지성",
        "한"
      ]
    },
    {
      "name": "Felix",
      "image": "022.jpg",
      "alternatives": [
        "Felix Lee",
        "Lee Felix",
        "Lee Yongbok",
        "Lee Yong-bok",
        "Yongbok",
        "필릭스",
        "이용복"
      ]
    },
    {
      "name": "Yeonjun",
      "image": "023.jpg",
      "alternatives": [
        "Choi Yeonjun",
        "Choi Yeon-jun",
        "연준",
        "최연준"
      ]
    },
    {
      "name": "Soobin",
      "image": "024.jpg",
      "alternatives": [
        "Choi Soobin",
        "Choi Soo-bin",
        "수빈",
        "최수빈"
      ]
    },
    {
      "name": "Hueningkai",
      "image": "025.jpg",
      "alternatives": [
        "Huening Kai",
        "Kai Kamal Huening",
        "Kamal Huening",
        "휴닝카이",
        "휴닝 카이"
      ]
    },
    {
      "name": "Heeseung",
      "image": "026.jpg",
      "alternatives": [
        "Lee Heeseung",
        "Lee Hee-seung",
        "희승",
        "이희승"
      ]
    },
    {
      "name": "Sunghoon",
      "image": "027.jpg",
      "alternatives": [
        "Park Sunghoon",
        "Park Sung-hoon",
        "성훈",
        "박성훈"
      ]
    },
    {
      "name": "Minho",
      "image": "028.jpg",
      "alternatives": [
        "Choi Minho",
        "Choi Min-ho",
        "민호",
        "최민호"
      ]
    },
    {
      "name": "Key",
      "image": "029.jpg",
      "alternatives": [
        "Kim Kibum",
        "Kim Ki-bum",
        "Kibum",
        "키",
        "김기범"
      ]
    },
    {
      "name": "Cha Eun-woo",
      "image": "030.jpg",
      "alternatives": [
        "Cha Eunwoo",
        "Eunwoo",
        "Lee Dongmin",
        "Lee Dong-min",
        "차은우",
        "이동민"
      ]
    }
  ]
};

const KPopIdolCeweCategory: CategoryMetadata = {
  "name": "Guess the Female K-Pop Idol",
  "folder": "tebak-idol-k-pop-cewe",
  "examples": [
    {
      "name": "Jisoo",
      "image": "001.jpg",
      "alternatives": [
        "Kim Jisoo",
        "Kim Ji-soo",
        "지수",
        "김지수"
      ]
    },
    {
      "name": "Jennie",
      "image": "002.jpg",
      "alternatives": [
        "Jennie Kim",
        "Kim Jennie",
        "제니",
        "김제니"
      ]
    },
    {
      "name": "Rosé",
      "image": "003.jpg",
      "alternatives": [
        "Rose",
        "Rosie",
        "Rosé Park",
        "Roseanne Park",
        "Park Chaeyoung",
        "Park Chae-young",
        "로제",
        "박채영"
      ]
    },
    {
      "name": "Lisa",
      "image": "004.jpg",
      "alternatives": [
        "Lalisa",
        "Lalisa Manobal",
        "Lalisa Manoban",
        "Lisa Manoban",
        "Manobal",
        "리사",
        "라리사 마노반"
      ]
    },
    {
      "name": "Nayeon",
      "image": "005.jpg",
      "alternatives": [
        "Im Nayeon",
        "Im Na-yeon",
        "나연",
        "임나연"
      ]
    },
    {
      "name": "Momo",
      "image": "006.jpg",
      "alternatives": [
        "Momo Hirai",
        "Hirai Momo",
        "모모",
        "히라이 모모"
      ]
    },
    {
      "name": "Sana",
      "image": "007.jpg",
      "alternatives": [
        "Sana Minatozaki",
        "Minatozaki Sana",
        "사나",
        "미나토자키 사나"
      ]
    },
    {
      "name": "Jihyo",
      "image": "008.jpg",
      "alternatives": [
        "Park Jihyo",
        "Park Ji-hyo",
        "지효",
        "박지효"
      ]
    },
    {
      "name": "Mina",
      "image": "009.jpg",
      "alternatives": [
        "Mina Myoui",
        "Myoui Mina",
        "미나",
        "묘이 미나"
      ]
    },
    {
      "name": "Tzuyu",
      "image": "010.jpg",
      "alternatives": [
        "Chou Tzuyu",
        "Chou Tzu-yu",
        "Tzuyu Chou",
        "쯔위",
        "저우쯔위"
      ]
    },
    {
      "name": "Irene",
      "image": "011.jpg",
      "alternatives": [
        "Irene Bae",
        "Bae Joohyun",
        "Bae Joo-hyun",
        "Joohyun",
        "아이린",
        "배주현"
      ]
    },
    {
      "name": "Seulgi",
      "image": "012.jpg",
      "alternatives": [
        "Kang Seulgi",
        "Kang Seul-gi",
        "슬기",
        "강슬기"
      ]
    },
    {
      "name": "Wendy",
      "image": "013.jpg",
      "alternatives": [
        "Son Seungwan",
        "Son Seung-wan",
        "웬디",
        "손승완"
      ]
    },
    {
      "name": "Joy",
      "image": "014.jpg",
      "alternatives": [
        "Park Sooyoung",
        "Park Soo-young",
        "조이",
        "박수영"
      ]
    },
    {
      "name": "Karina",
      "image": "015.jpg",
      "alternatives": [
        "Yoo Jimin",
        "Yoo Ji-min",
        "카리나",
        "유지민"
      ]
    },
    {
      "name": "Giselle",
      "image": "016.jpg",
      "alternatives": [
        "Aeri Uchinaga",
        "Uchinaga Aeri",
        "지젤",
        "우치나가 애리"
      ]
    },
    {
      "name": "Winter",
      "image": "017.jpg",
      "alternatives": [
        "Kim Minjeong",
        "Kim Min-jeong",
        "윈터",
        "김민정"
      ]
    },
    {
      "name": "Ningning",
      "image": "018.jpg",
      "alternatives": [
        "Ning Yizhuo",
        "닝닝",
        "닝이줘"
      ]
    },
    {
      "name": "Minji",
      "image": "019.jpg",
      "alternatives": [
        "Kim Minji",
        "Kim Min-ji",
        "민지",
        "김민지"
      ]
    },
    {
      "name": "Hanni",
      "image": "020.jpg",
      "alternatives": [
        "Hanni Pham",
        "Pham Ngoc Han",
        "팜 응옥 헌",
        "하니"
      ]
    },
    {
      "name": "Yujin",
      "image": "021.jpg",
      "alternatives": [
        "An Yujin",
        "An Yu-jin",
        "안유진"
      ]
    },
    {
      "name": "Wonyoung",
      "image": "022.jpg",
      "alternatives": [
        "Jang Wonyoung",
        "Jang Won-young",
        "원영",
        "장원영"
      ]
    },
    {
      "name": "Gaeul",
      "image": "023.jpg",
      "alternatives": [
        "Kim Gaeul",
        "Kim Ga-eul",
        "가을",
        "김가을"
      ]
    },
    {
      "name": "Sakura",
      "image": "024.jpg",
      "alternatives": [
        "Sakura Miyawaki",
        "Miyawaki Sakura",
        "사쿠라",
        "미야와키 사쿠라"
      ]
    },
    {
      "name": "Chaewon",
      "image": "025.jpg",
      "alternatives": [
        "Kim Chaewon",
        "Kim Chae-won",
        "채원",
        "김채원"
      ]
    },
    {
      "name": "Yunjin",
      "image": "026.jpg",
      "alternatives": [
        "Huh Yunjin",
        "Huh Yun-jin",
        "윤진",
        "허윤진"
      ]
    },
    {
      "name": "Yeji",
      "image": "027.jpg",
      "alternatives": [
        "Hwang Yeji",
        "Hwang Ye-ji",
        "예지",
        "황예지"
      ]
    },
    {
      "name": "Ryujin",
      "image": "028.jpg",
      "alternatives": [
        "Shin Ryujin",
        "Shin Ryu-jin",
        "류진",
        "신류진"
      ]
    },
    {
      "name": "Miyeon",
      "image": "029.jpg",
      "alternatives": [
        "Cho Miyeon",
        "Cho Mi-yeon",
        "조미연",
        "미연"
      ]
    },
    {
      "name": "Taeyeon",
      "image": "030.jpg",
      "alternatives": [
        "Kim Taeyeon",
        "Kim Tae-yeon",
        "태연",
        "김태연"
      ]
    }
  ]
};

const JakartaDistrictsCategory: CategoryMetadata = {
  "name": "Jakarta Districts",
  "folder": "jakarta-districts",
  "examples": [
    {
      "name": "Kepulauan Seribu Utara",
      "image": "001.jpg",
      "alternatives": [
        "Kep. Seribu Utara",
        "Kecamatan Kepulauan Seribu Utara"
      ]
    },
    {
      "name": "Kepulauan Seribu Selatan",
      "image": "002.jpg",
      "alternatives": [
        "Kep. Seribu Selatan",
        "Kecamatan Kepulauan Seribu Selatan"
      ]
    },
    {
      "name": "Gambir",
      "image": "003.jpg",
      "alternatives": [
        "Kecamatan Gambir"
      ]
    },
    {
      "name": "Sawah Besar",
      "image": "004.jpg",
      "alternatives": [
        "Kecamatan Sawah Besar"
      ]
    },
    {
      "name": "Kemayoran",
      "image": "005.jpg",
      "alternatives": [
        "Kecamatan Kemayoran"
      ]
    },
    {
      "name": "Senen",
      "image": "006.jpg",
      "alternatives": [
        "Kecamatan Senen"
      ]
    },
    {
      "name": "Cempaka Putih",
      "image": "007.jpg",
      "alternatives": [
        "Kecamatan Cempaka Putih"
      ]
    },
    {
      "name": "Menteng",
      "image": "008.jpg",
      "alternatives": [
        "Kecamatan Menteng"
      ]
    },
    {
      "name": "Tanah Abang",
      "image": "009.jpg",
      "alternatives": [
        "Kecamatan Tanah Abang"
      ]
    },
    {
      "name": "Johar Baru",
      "image": "010.jpg",
      "alternatives": [
        "Kecamatan Johar Baru"
      ]
    },
    {
      "name": "Penjaringan",
      "image": "011.jpg",
      "alternatives": [
        "Kecamatan Penjaringan"
      ]
    },
    {
      "name": "Tanjung Priok",
      "image": "012.jpg",
      "alternatives": [
        "Tanjung Priuk",
        "Kecamatan Tanjung Priok"
      ]
    },
    {
      "name": "Koja",
      "image": "013.jpg",
      "alternatives": [
        "Kecamatan Koja"
      ]
    },
    {
      "name": "Cilincing",
      "image": "014.jpg",
      "alternatives": [
        "Kecamatan Cilincing"
      ]
    },
    {
      "name": "Pademangan",
      "image": "015.jpg",
      "alternatives": [
        "Kecamatan Pademangan"
      ]
    },
    {
      "name": "Kelapa Gading",
      "image": "016.jpg",
      "alternatives": [
        "Kecamatan Kelapa Gading"
      ]
    },
    {
      "name": "Cengkareng",
      "image": "017.jpg",
      "alternatives": [
        "Kecamatan Cengkareng"
      ]
    },
    {
      "name": "Grogol Petamburan",
      "image": "018.jpg",
      "alternatives": [
        "Grogol-Petamburan",
        "Kecamatan Grogol Petamburan"
      ]
    },
    {
      "name": "Taman Sari",
      "image": "019.jpg",
      "alternatives": [
        "Tamansari",
        "Kecamatan Taman Sari"
      ]
    },
    {
      "name": "Tambora",
      "image": "020.jpg",
      "alternatives": [
        "Kecamatan Tambora"
      ]
    },
    {
      "name": "Kebon Jeruk",
      "image": "021.jpg",
      "alternatives": [
        "Kebonjeruk",
        "Kecamatan Kebon Jeruk"
      ]
    },
    {
      "name": "Kalideres",
      "image": "022.jpg",
      "alternatives": [
        "Kali Deres",
        "Kecamatan Kalideres"
      ]
    },
    {
      "name": "Palmerah",
      "image": "023.jpg",
      "alternatives": [
        "Pal Merah",
        "Kecamatan Palmerah"
      ]
    },
    {
      "name": "Kembangan",
      "image": "024.jpg",
      "alternatives": [
        "Kecamatan Kembangan"
      ]
    },
    {
      "name": "Tebet",
      "image": "025.jpg",
      "alternatives": [
        "Kecamatan Tebet"
      ]
    },
    {
      "name": "Setiabudi",
      "image": "026.jpg",
      "alternatives": [
        "Setia Budi",
        "Kecamatan Setiabudi"
      ]
    },
    {
      "name": "Mampang Prapatan",
      "image": "027.jpg",
      "alternatives": [
        "Kecamatan Mampang Prapatan"
      ]
    },
    {
      "name": "Pasar Minggu",
      "image": "028.jpg",
      "alternatives": [
        "Kecamatan Pasar Minggu"
      ]
    },
    {
      "name": "Kebayoran Lama",
      "image": "029.jpg",
      "alternatives": [
        "Kecamatan Kebayoran Lama"
      ]
    },
    {
      "name": "Cilandak",
      "image": "030.jpg",
      "alternatives": [
        "Kecamatan Cilandak"
      ]
    },
    {
      "name": "Kebayoran Baru",
      "image": "031.jpg",
      "alternatives": [
        "Kecamatan Kebayoran Baru"
      ]
    },
    {
      "name": "Pancoran",
      "image": "032.jpg",
      "alternatives": [
        "Kecamatan Pancoran"
      ]
    },
    {
      "name": "Jagakarsa",
      "image": "033.jpg",
      "alternatives": [
        "Kecamatan Jagakarsa"
      ]
    },
    {
      "name": "Pesanggrahan",
      "image": "034.jpg",
      "alternatives": [
        "Kecamatan Pesanggrahan"
      ]
    },
    {
      "name": "Matraman",
      "image": "035.jpg",
      "alternatives": [
        "Kecamatan Matraman"
      ]
    },
    {
      "name": "Pulo Gadung",
      "image": "036.jpg",
      "alternatives": [
        "Pulogadung",
        "Kecamatan Pulo Gadung"
      ]
    },
    {
      "name": "Jatinegara",
      "image": "037.jpg",
      "alternatives": [
        "Kecamatan Jatinegara"
      ]
    },
    {
      "name": "Kramat Jati",
      "image": "038.jpg",
      "alternatives": [
        "Kramatjati",
        "Kecamatan Kramat Jati"
      ]
    },
    {
      "name": "Pasar Rebo",
      "image": "039.jpg",
      "alternatives": [
        "Pasarrebo",
        "Kecamatan Pasar Rebo"
      ]
    },
    {
      "name": "Cakung",
      "image": "040.jpg",
      "alternatives": [
        "Kecamatan Cakung"
      ]
    },
    {
      "name": "Duren Sawit",
      "image": "041.jpg",
      "alternatives": [
        "Kecamatan Duren Sawit"
      ]
    },
    {
      "name": "Makasar",
      "image": "042.jpg",
      "alternatives": [
        "Kecamatan Makasar"
      ]
    },
    {
      "name": "Ciracas",
      "image": "043.jpg",
      "alternatives": [
        "Kecamatan Ciracas"
      ]
    },
    {
      "name": "Cipayung",
      "image": "044.jpg",
      "alternatives": [
        "Kecamatan Cipayung"
      ]
    }
  ]
};

const SoundtrackFilmCategory: CategoryMetadata = {
  "name": "Soundtrack Film",
  "folder": "soundtrack-film",
  "examples": [
    {
      "name": "Young and Beautiful",
      "artist": "Lana Del Rey",
      "audio": {
        "itunesId": 1440857081,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/0b/8a/d70b8adf-8a27-aafa-76a4-f59200be9ab0/mzaf_6008955516336655319.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e3/e3/13/e3e31393-abf5-e9b1-edc4-20ede35d0c75/13UMGIM43701.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Great Gatsby",
        "Great Gatsby"
      ]
    },
    {
      "name": "What Was I Made For?",
      "artist": "Billie Eilish",
      "audio": {
        "itunesId": 1689239800,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/16/69/77/16697701-c8c4-6d9c-4491-7423e3fde6e8/mzaf_13139724549993369958.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c0/54/97/c05497aa-c19f-bf4f-de29-71edf30fbefb/075679688767.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Barbie"
      ]
    },
    {
      "name": "Happy",
      "artist": "Pharrell Williams",
      "audio": {
        "itunesId": 863835363,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/a0/19/eda019cf-2794-66d1-208d-2e2e74c26c3d/mzaf_16469762943852039623.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/ff/5e/76ff5ee0-7ab4-2ac2-2598-486a9ccc06e1/886444516877.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Despicable Me 2",
        "Despicable Me"
      ]
    },
    {
      "name": "Can't Stop the Feeling!",
      "artist": "Justin Timberlake",
      "audio": {
        "itunesId": 1154239184,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/41/2d/86412d20-2f4d-39fc-221b-3f643d7c99c6/mzaf_9909715182585785919.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/68/19/43/68194388-efa7-3afe-8a15-a4c3eebef1f6/886445915211.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Trolls"
      ]
    },
    {
      "name": "Lose Yourself",
      "artist": "Eminem",
      "audio": {
        "itunesId": 1444221569,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bd/33/83/bd3383a0-28db-e228-7e91-2fc853a69f9b/mzaf_15595266726876786425.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/88/8e/5d/888e5d4e-a2a4-aa18-3f5f-e259f0bb8a49/00606949350826.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "8 Mile"
      ]
    },
    {
      "name": "Purple Rain",
      "artist": "Prince & The Revolution",
      "audio": {
        "itunesId": 1229320478,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/70/9b/4a709b41-3c29-626a-ca69-44aa907f4705/mzaf_14388295257133509788.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c1/b6/79/c1b679f5-d59d-1b3e-62ab-514de20f06c6/093624912002.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Purple Rain"
      ]
    },
    {
      "name": "Shallow",
      "artist": "Lady Gaga & Bradley Cooper",
      "audio": {
        "itunesId": 1434371887,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/cc/ed/0ccced59-6e6f-f0a0-0c9a-d20bfd475052/mzaf_26600833784075363.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b1/9f/ef/b19fef51-79de-a940-e8ab-9e4e07b04d96/18UMGIM53752.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "A Star Is Born"
      ]
    },
    {
      "name": "Danger Zone",
      "artist": "Kenny Loggins",
      "audio": {
        "itunesId": 387193955,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8d/c8/19/8dc81935-5620-0b29-3f4c-acc3f6479796/mzaf_14998514993249023640.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/81/2f/27/812f27f8-4c88-7b16-8a54-5113fa169781/dj.jvcruggi.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Top Gun"
      ]
    },
    {
      "name": "I Will Always Love You",
      "artist": "Whitney Houston",
      "audio": {
        "itunesId": 388151901,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/03/d2/1a/03d21aca-c69e-09af-03ef-118004e68ab5/mzaf_17408932698913708736.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/82/f3/e9/82f3e968-8174-c5eb-7fc5-36384d050129/dj.mdauihuy.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Bodyguard",
        "Bodyguard"
      ]
    },
    {
      "name": "My Heart Will Go On",
      "artist": "Céline Dion",
      "audio": {
        "itunesId": 1481507900,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f4/e9/69/f4e9695a-ab90-1946-abe0-77e8fa96ccfc/mzaf_10170763914731960323.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e3/35/d0/e335d074-3d62-f1ca-0ebd-dbc79f7eb477/886447917251.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Titanic"
      ]
    },
    {
      "name": "I Don't Want to Miss a Thing",
      "artist": "Aerosmith",
      "audio": {
        "itunesId": 217271368,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2b/cc/11/2bcc117d-4af2-16e7-d6d6-ada6daf94b89/mzaf_4404710048553507758.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0a/f1/af/0af1af45-7deb-3252-15e2-c1394b574d64/mzi.lfxshysm.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Armageddon"
      ]
    },
    {
      "name": "A Thousand Years",
      "artist": "Christina Perri",
      "audio": {
        "itunesId": 467980724,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8e/3a/e7/8e3ae749-5e13-a9ca-fef6-61d615bc3087/mzaf_5415208554281396500.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f5/2e/83/f52e8357-9cf4-e644-c365-3c21839f85ac/mzi.staekbjw.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Twilight Saga: Breaking Dawn - Part 1",
        "Breaking Dawn",
        "Twilight"
      ]
    },
    {
      "name": "We Don't Talk About Bruno",
      "artist": "Encanto - Cast",
      "audio": {
        "itunesId": 1594677760,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/55/0a/76/550a76f2-cf9c-3e07-8b9c-5c210e73af44/mzaf_13858819433882654714.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/94/4d/9a/944d9a8d-0549-f537-5706-5b083bd84a7d/21UM1IM38949.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Encanto"
      ]
    },
    {
      "name": "Let It Go",
      "artist": "Idina Menzel",
      "audio": {
        "itunesId": 1440626764,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/4e/be/6c4ebef9-901d-e32f-c770-cf26ee589179/mzaf_7585957285423980495.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e7/ed/8a/e7ed8a2c-4835-e4dc-efec-5e81abd6c241/13DMGIM04438.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Frozen"
      ]
    },
    {
      "name": "Sunflower",
      "artist": "Post Malone & Swae Lee",
      "audio": {
        "itunesId": 1445949267,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/98/f0/d6/98f0d67e-f8bf-762d-cac7-1c6b3b6b35dd/mzaf_4543283896248560946.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4b/30/2c/4b302cb6-7a14-5464-4e97-0577e9d0be49/18UMGIM82277.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Spider-Man: Into the Spider-Verse",
        "Into the Spider-Verse",
        "Spider-Verse",
        "Spider-Man"
      ]
    },
    {
      "name": "Eye of the Tiger",
      "artist": "Survivor",
      "audio": {
        "itunesId": 207445080,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/88/98/17/889817e8-2454-4696-dd3e-8bdef3f5ed7e/mzaf_18139591310479474983.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/49/21/4d/49214d77-2eb5-60a1-75d3-67d30b449326/dj.szkhyuyj.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Rocky III",
        "Rocky IV",
        "Rocky"
      ]
    },
    {
      "name": "Stayin' Alive",
      "artist": "Bee Gees",
      "audio": {
        "itunesId": 1442259185,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/75/b7/30/75b730e8-541d-980d-54d4-f111ae9aece8/mzaf_732787148297582194.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/45/db/1d/45db1dac-fe00-3681-b216-266deea6e4cc/17UM1IM26789.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Saturday Night Fever"
      ]
    },
    {
      "name": "Skyfall",
      "artist": "Adele",
      "audio": {
        "itunesId": 566322365,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/48/0e/6c480edc-89f5-a9cf-b309-63c5237efe92/mzaf_3142604484249449871.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b3/fe/cf/b3fecf76-0359-8e14-0651-4b101fc68a3f/886443673632.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Skyfall"
      ]
    },
    {
      "name": "Love Me Like You Do",
      "artist": "Ellie Goulding",
      "audio": {
        "itunesId": 1440845808,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e2/21/36/e2213685-b698-b67d-36e4-33e94a8977cc/mzaf_14038067521690556637.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/fd/7a/13/fd7a1394-5ce1-6da6-93ad-977533762a1f/15UMGIM00463.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Fifty Shades of Grey",
        "Fifty Shades"
      ]
    },
    {
      "name": "Ghostbusters",
      "artist": "Ray Parker Jr.",
      "audio": {
        "itunesId": 1484413134,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/63/8b/e3/638be3a1-2f5e-5cff-9b58-085e3b793cbd/mzaf_10733010531783613784.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c5/96/63/c596638c-a823-1a5e-dba0-6f1df67ab671/886447946862.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Ghostbusters"
      ]
    },
    {
      "name": "Flashdance... What a Feeling",
      "artist": "Irene Cara",
      "audio": {
        "itunesId": 280711410,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ee/f0/fd/eef0fda5-3a77-ba9a-41e1-31e0fe603faa/mzaf_4287430643698303778.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/a6/89/fb/a689fb59-04a8-dd18-d4d4-94c0918f1463/3256.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Flashdance",
        "What a Feeling"
      ]
    },
    {
      "name": "Gangsta's Paradise",
      "artist": "Coolio",
      "audio": {
        "itunesId": 1605189373,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c1/28/9e/c1289efd-07f3-d33c-4f83-ee46496b131c/mzaf_1464096825618179366.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c2/23/0b/c2230b5f-e753-e9b0-c032-b9ea0713450f/016998513262.png/100x100bb.jpg"
      },
      "alternatives": [
        "Dangerous Minds"
      ]
    },
    {
      "name": "Kiss from a Rose",
      "artist": "Seal",
      "audio": {
        "itunesId": 302788219,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/d1/d4/11d1d454-f2b7-984e-521a-a4b45fb2a158/mzaf_17567757318168898161.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/34/b5/2f/34b52f15-c64a-6971-78d3-277d08d9779d/dj.bxnijqdz.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Batman Forever",
        "Batman"
      ]
    },
    {
      "name": "Iris",
      "artist": "The Goo Goo Dolls",
      "audio": {
        "itunesId": 1109658204,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/60/17/35/60173512-3d5c-1d6f-549e-d8ddafa93e07/mzaf_5281658494050788067.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2c/13/18/2c131801-00af-58b1-3cc2-13abf4ad5416/093624919162.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "City of Angels"
      ]
    },
    {
      "name": "You've Got a Friend in Me",
      "artist": "Randy Newman",
      "audio": {
        "itunesId": 1452873021,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/33/7d/74337de2-3b51-db2e-3f46-2b4159212c89/mzaf_1795543695107107317.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c5/e3/b2/c5e3b283-202e-ab76-fef2-3300b83c22e1/06PNDIM00030.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Toy Story"
      ]
    },
    {
      "name": "Streets of Philadelphia",
      "artist": "Bruce Springsteen",
      "audio": {
        "itunesId": 272899288,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/c2/dc/53c2dc1a-80b7-6faf-b115-cb26feba4c27/mzaf_3935405806104254596.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/e5/d6/fc/mzi.npwnakpt.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Philadelphia"
      ]
    },
    {
      "name": "Footloose",
      "artist": "Kenny Loggins",
      "audio": {
        "itunesId": 1164757333,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/18/68/2218688a-ff36-7277-56de-c6b221d691c8/mzaf_12250270063124855744.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ab/e1/f9/abe1f91c-4f32-4384-6632-13334c07c4b2/886446159812.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Footloose"
      ]
    },
    {
      "name": "Unchained Melody",
      "artist": "The Righteous Brothers",
      "audio": {
        "itunesId": 1440492772,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c7/ee/8b/c7ee8b9f-d163-f583-1d95-0e480255a28b/mzaf_16782687670938493222.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e2/b0/27/e2b027f5-014a-c1a0-e565-669fd6e354f5/00042284724821.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Ghost"
      ]
    },
    {
      "name": "See You Again",
      "artist": "Wiz Khalifa feat. Charlie Puth",
      "audio": {
        "itunesId": 966411602,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ef/54/3d/ef543d55-58cb-320e-8dc7-084336d961d0/mzaf_15679467696516524072.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e6/8a/68/e68a688e-129e-cb9d-938f-bc3ee37059ae/075679930910.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Furious 7",
        "Fast & Furious 7",
        "Fast and Furious"
      ]
    },
    {
      "name": "How Far I'll Go",
      "artist": "Alessia Cara",
      "audio": {
        "itunesId": 1440635581,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/46/e7/ad/46e7add6-16e4-8776-bac5-73fadbc84564/mzaf_8694675129616757764.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/35/24/1b/35241b7c-a539-1cd1-a855-f656cb46f67d/16UMGIM75345.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Moana"
      ]
    },
    {
      "name": "You're the One That I Want",
      "artist": "John Travolta & Olivia Newton-John",
      "audio": {
        "itunesId": 1440844700,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f0/c9/3a/f0c93aff-230f-a7f6-d1b6-37ebcc02d62c/mzaf_5514414658492873704.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/25/d5/dc/25d5dc67-bf45-6e42-510e-bcf6bcee1cda/00602547377951.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Grease"
      ]
    },
    {
      "name": "I'm a Believer",
      "artist": "Smash Mouth",
      "audio": {
        "itunesId": 1440517522,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8a/fe/70/8afe70e7-668f-b674-7cb9-c91653486c6f/mzaf_12130408814718476286.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/19/95/ea/1995eaa5-4bed-69b3-b43d-6c78be331e6b/06UMGIM59182.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Shrek"
      ]
    },
    {
      "name": "The Power of Love",
      "artist": "Huey Lewis & The News",
      "audio": {
        "itunesId": 725785116,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/73/1e/31/731e311f-820f-7855-3ccd-21a2fe5d06c2/mzaf_12448959661475577246.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/00/da/b3/00dab3f6-5b8a-de2b-9399-0d40984807ea/13UABIM54788.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Back to the Future"
      ]
    },
    {
      "name": "(I've Had) The Time of My Life",
      "artist": "Bill Medley & Jennifer Warnes",
      "audio": {
        "itunesId": 254938549,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/f3/49/41f34968-bfb6-7253-58f6-e2d56b0e0979/mzaf_6987448208011331365.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8c/f2/1f/8cf21f62-eed1-64c0-e710-df52dc3556c3/078635640823.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Dirty Dancing",
        "The Time of My Life"
      ]
    },
    {
      "name": "(Everything I Do) I Do It for You",
      "artist": "Bryan Adams",
      "audio": {
        "itunesId": 1440784715,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d0/c9/f6/d0c9f679-5af6-a0d3-ea72-ca97144aec33/mzaf_3810195087857353563.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/a1/e2/48/a1e248b2-fa77-1537-3702-642ba4fa3d48/06UMGIM43948.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Robin Hood: Prince of Thieves",
        "Robin Hood",
        "Everything I Do"
      ]
    },
    {
      "name": "Can You Feel the Love Tonight",
      "artist": "Elton John",
      "audio": {
        "itunesId": 1445733073,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/bf/4b/2fbf4bd4-c6bd-6f2e-d171-f0ec292a3658/mzaf_5355432627439173482.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ce/80/89/ce808921-d594-fa7f-03e8-adcc92a69de8/06PNDIM00020.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Lion King",
        "Lion King"
      ]
    },
    {
      "name": "Beauty and the Beast",
      "artist": "Ariana Grande & John Legend",
      "audio": {
        "itunesId": 1443430125,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/b4/23/d5b423dc-520e-b69f-bd3a-4c3b0cc8154e/mzaf_1360783352808834444.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/de/e3/49/dee3493a-14c8-0ded-8e27-05561bf8cc93/00050087362898.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Beauty and the Beast"
      ]
    },
    {
      "name": "Part of Your World",
      "artist": "Halle",
      "audio": {
        "itunesId": 1684317721,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/f9/5a/0df95a8a-9336-6b54-3172-1c4afd2878b5/mzaf_12784391800518016560.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/9f/ae/fd/9faefda3-d883-f3f1-e1e2-578ce6d75907/23UMGIM44884.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Little Mermaid",
        "Little Mermaid"
      ]
    },
    {
      "name": "I See the Light",
      "artist": "Mandy Moore & Zachary Levi",
      "audio": {
        "itunesId": 1440639422,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/89/72/a6/8972a62c-0b49-cd20-0f97-4feb2a6241fb/mzaf_2390407734219077173.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8c/fa/65/8cfa6553-c2f6-0fd2-51a6-b2572eb1990b/10DMGIM01899.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Tangled"
      ]
    },
    {
      "name": "A Whole New World",
      "artist": "ZAYN & Zhavia",
      "audio": {
        "itunesId": 1462702887,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/35/47/5a/35475a69-70f7-e842-19ae-0eb237068960/mzaf_10380858193796938723.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/f1/5c/07f15c32-67d9-243f-0cc1-527cd3e6fce2/19UMGIM38402.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Aladdin"
      ]
    },
    {
      "name": "You'll Be in My Heart",
      "artist": "Phil Collins",
      "audio": {
        "itunesId": 1437333914,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/08/fc/47/08fc476e-a468-6d99-7a38-10dd069438ad/mzaf_9160167947158091816.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/09/ff/d4/09ffd48c-f525-ae2b-be96-b12696d83a49/18UMGIM62087.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Tarzan"
      ]
    },
    {
      "name": "Golden",
      "artist": "HUNTR/X",
      "audio": {
        "itunesId": 1820264150,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/9d/a1/4a9da1c4-096f-8f45-4a3b-c883c45ca451/mzaf_3059921854949935161.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "KPop Demon Hunters"
      ]
    },
    {
      "name": "City of Stars",
      "artist": "Ryan Gosling & Emma Stone",
      "audio": {
        "itunesId": 1440864172,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/f3/e5/78f3e590-2f11-e9ea-91a6-ec8470533557/mzaf_17144556682320414093.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/bb/47/a3/bb47a36e-57b8-9260-f9a4-d09851145c45/00602557100556.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "La La Land"
      ]
    },
    {
      "name": "This Is Me",
      "artist": "Keala Settle & The Greatest Showman Ensemble",
      "audio": {
        "itunesId": 1299856916,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/19/14/ef/1914efd4-057f-db2c-1959-0a064ae3f3df/mzaf_14670696818387595514.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a6/63/54/a6635418-7d49-b237-d1c9-ba85fa57dbc6/075679886613.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "The Greatest Showman",
        "Greatest Showman"
      ]
    },
    {
      "name": "Life Is a Highway",
      "artist": "Rascal Flatts",
      "audio": {
        "itunesId": 1440667482,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/4f/24/c14f24fb-b08a-6f30-ae9d-6e9ee6df367c/mzaf_8556579710511332330.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/eb/f3/00/ebf300a7-22ab-9f61-29ef-9c86acc889b3/16DMGIM07683.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Cars"
      ]
    },
    {
      "name": "Ada Apa dengan Cinta",
      "artist": "Melly Goeslaw & Eric Erlangga",
      "audio": {
        "itunesId": 534893652,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1b/7d/97/1b7d979f-fc6e-955d-dc7e-d6040a111e18/mzaf_5120829858832467549.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/f2/8e/07/f28e07d9-a455-9b1f-dbce-854c9eae7cba/OST_-_Apa_Apa_Dengan_Cinta.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Ada Apa dengan Cinta?",
        "AADC"
      ]
    },
    {
      "name": "Laskar Pelangi",
      "artist": "Nidji",
      "audio": {
        "itunesId": 766160395,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/69/d7/5869d728-bd49-52e0-a7e5-4aa8007112d0/mzaf_17684138070605829153.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ce/dd/97/cedd97a8-c784-2508-9356-d6cbc9b9a195/NIDJI_LASKAR_PELANGI.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Laskar Pelangi"
      ]
    },
    {
      "name": "Cinta Sejati",
      "artist": "Bunga Citra Lestari",
      "audio": {
        "itunesId": 583269196,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/4b/a3/a74ba3a8-67b5-9403-24d4-5c3f9eb70b5d/mzaf_2105752674990647684.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/7b/08/01/7b0801ab-e0ac-b7c2-8608-ee6fec951c19/Habibi_Ainun.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Habibie & Ainun",
        "Habibie dan Ainun"
      ]
    },
    {
      "name": "Perahu Kertas",
      "artist": "Maudy Ayunda",
      "audio": {
        "itunesId": 1846358687,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/08/52/90/08529004-f598-aad4-6a47-38cb28a04241/mzaf_16941415119250020272.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f6/96/43/f6964361-ad24-6af6-c945-c2e5c6e36492/25UM1IM02714.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Perahu Kertas"
      ]
    },
    {
      "name": "Ayat-Ayat Cinta",
      "artist": "Rossa",
      "audio": {
        "itunesId": 1846625452,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a1/89/7c/a1897c67-4ca9-a870-d1e1-120fa58babfc/mzaf_5583237511543653215.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a5/dd/e4/a5dde42f-3e0f-ca6d-96be-45eeb2c54f05/25UM1IM02685.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Ayat-Ayat Cinta"
      ]
    }
  ]
};

const FilmDisneyCategory: CategoryMetadata = {
  "name": "Film Disney",
  "folder": "film-disney",
  "examples": [
    {
      "name": "Moana",
      "artist": "Auli'i Cravalho",
      "audio": {
        "itunesId": 1440635266,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/96/96/b0/9696b027-1254-2797-32c5-eb4df9a3c5ac/mzaf_10788395010932044748.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/35/24/1b/35241b7c-a539-1cd1-a855-f656cb46f67d/16UMGIM75345.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Vaiana"
      ]
    },
    {
      "name": "Encanto",
      "artist": "Encanto - Cast",
      "audio": {
        "itunesId": 1594677760,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/55/0a/76/550a76f2-cf9c-3e07-8b9c-5c210e73af44/mzaf_13858819433882654714.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/94/4d/9a/944d9a8d-0549-f537-5706-5b083bd84a7d/21UM1IM38949.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Frozen",
      "artist": "Idina Menzel",
      "audio": {
        "itunesId": 1440618281,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/43/5f/36/435f3609-ddd5-bc10-3dbb-ddf5872b93ce/mzaf_9461789858996596537.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4c/5d/31/4c5d3166-3a4b-fb3c-473e-1776ff947466/13DMGIM04437.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Tangled",
      "artist": "Mandy Moore & Zachary Levi",
      "audio": {
        "itunesId": 1440639422,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/89/72/a6/8972a62c-0b49-cd20-0f97-4feb2a6241fb/mzaf_2390407734219077173.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8c/fa/65/8cfa6553-c2f6-0fd2-51a6-b2572eb1990b/10DMGIM01899.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Rapunzel"
      ]
    },
    {
      "name": "Tarzan",
      "artist": "Phil Collins",
      "audio": {
        "itunesId": 1437333914,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/08/fc/47/08fc476e-a468-6d99-7a38-10dd069438ad/mzaf_9160167947158091816.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/09/ff/d4/09ffd48c-f525-ae2b-be96-b12696d83a49/18UMGIM62087.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Beauty and the Beast",
      "artist": "Angela Lansbury",
      "audio": {
        "itunesId": 1440618907,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/62/5b/70625bb9-1893-9c1c-1897-8f9bbd0813f1/mzaf_17721922519898881239.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ee/15/30/ee153061-293c-d2be-0d71-d90347de5921/10DMGIM01646.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Si Cantik dan Si Buruk Rupa"
      ]
    },
    {
      "name": "Toy Story",
      "artist": "Randy Newman",
      "audio": {
        "itunesId": 1452873021,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/33/7d/74337de2-3b51-db2e-3f46-2b4159212c89/mzaf_1795543695107107317.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/c5/e3/b2/c5e3b283-202e-ab76-fef2-3300b83c22e1/06PNDIM00030.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hercules",
      "artist": "Roger Bart",
      "audio": {
        "itunesId": 1412859027,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ae/e0/0d/aee00de0-4c5c-f854-b8a5-4d9496181e2e/mzaf_13468286191233087315.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/83/fc/a0/83fca0de-3758-68b0-db57-54502348c25d/18UMGIM43242.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cars",
      "artist": "Rascal Flatts",
      "audio": {
        "itunesId": 1440667482,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/4f/24/c14f24fb-b08a-6f30-ae9d-6e9ee6df367c/mzaf_8556579710511332330.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/eb/f3/00/ebf300a7-22ab-9f61-29ef-9c86acc889b3/16DMGIM07683.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Snow White and the Seven Dwarfs",
      "artist": "Adriana Caselotti",
      "audio": {
        "itunesId": 1409984210,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ba/6c/7b/ba6c7bf9-96fa-094f-fb2f-4dca1a14457e/mzaf_8317721982193187046.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7e/91/cf/7e91cf7a-8f57-855d-e937-d6542509ca5b/00050087401252.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Snow White",
        "Putri Salju"
      ]
    },
    {
      "name": "Pinocchio",
      "artist": "Cliff Edwards",
      "audio": {
        "itunesId": 1440670529,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/70/b0/0170b0b0-3700-d54c-2ca9-e0c591317d16/mzaf_1263223438312734557.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/e0/c2/d1e0c2e1-030a-7fa9-2516-bcae2b3b09ad/06PNDIM00016.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Pinokio"
      ]
    },
    {
      "name": "The Little Mermaid",
      "artist": "Samuel E. Wright",
      "audio": {
        "itunesId": 1440661297,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6d/56/f1/6d56f14e-6eb9-bccb-f35f-cc095198b214/mzaf_12691324882737178120.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8f/f0/36/8ff03679-d5d5-a438-0be0-ccb35232a22a/06PNDIM00543.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Little Mermaid",
        "Putri Duyung"
      ]
    },
    {
      "name": "Aladdin",
      "artist": "Lea Salonga & Brad Kane",
      "audio": {
        "itunesId": 1440722284,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7e/50/22/7e5022ce-974d-8a47-efda-efe789cd206c/mzaf_16690203909300285497.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/56/99/47/56994761-ed8e-1e0b-15f9-7b649923ac42/06PNDIM00296.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Lion King",
      "artist": "Nathan Lane & Ernie Sabella",
      "audio": {
        "itunesId": 1445732931,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/be/3a/3fbe3ae4-6bdf-3ab5-b1fc-c64ed09f295f/mzaf_14415717605075682462.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ce/80/89/ce808921-d594-fa7f-03e8-adcc92a69de8/06PNDIM00020.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Lion King"
      ]
    },
    {
      "name": "Lilo & Stitch",
      "artist": "Kamehameha Schools Children's Chorus & Mark Keali'i Ho'omalu",
      "audio": {
        "itunesId": 1440736677,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/61/1a/6e/611a6e02-12e3-c3dd-bcda-4a7ddb9d6dd2/mzaf_4439632197123545424.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/8c/f5/08/8cf5086f-5213-1f04-2599-c57db9dbba74/00050086073474.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Lilo and Stitch"
      ]
    },
    {
      "name": "Pocahontas",
      "artist": "Judy Kuhn",
      "audio": {
        "itunesId": 1440720093,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d3/90/b2/d390b2ea-9501-cd3b-b4be-238d63a51c5f/mzaf_10571805724917504432.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b1/e5/fb/b1e5fb10-64c5-12ca-4ef1-ceb0452a450c/06PNDIM00013.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "High School Musical",
      "artist": "Troy & Gabriella",
      "audio": {
        "itunesId": 1440747342,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bc/c2/5a/bcc25aae-5d96-8558-6499-15e9563f690a/mzaf_15575613973942639607.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/12/92/8a/12928ad9-c140-3cf4-3f48-1ed6300fbf95/09BVMIM00576.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "HSM"
      ]
    },
    {
      "name": "Mulan",
      "artist": "Donny Osmond",
      "audio": {
        "itunesId": 1440662805,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/36/68/0f36686c-5e20-6fa3-86d8-0aa19a1a8025/mzaf_12152013571508836328.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a2/8d/7c/a28d7cf3-b9a3-9232-0414-771ead69a46c/06PNDIM00133.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Coco",
      "artist": "Anthony Gonzalez & Gael García Bernal",
      "audio": {
        "itunesId": 1442277221,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d9/31/9a/d9319a9f-cca5-e48c-4823-545fb6f1ea40/mzaf_14496394946122474943.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7a/c2/33/7ac23345-dba2-c541-f995-5e45fd6ac988/17UM1IM42577.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Turning Red",
      "artist": "4*TOWN",
      "audio": {
        "itunesId": 1610789903,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d9/19/b7/d919b7a6-64fc-bc94-ac25-83f2789f0a17/mzaf_16463984247062572495.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/bd/88/2ebd889a-c1f9-ad5c-8b2e-7f16e84d512f/22UMGIM16492.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Princess and the Frog",
      "artist": "Anika Noni Rose",
      "audio": {
        "itunesId": 1417397131,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e7/0f/ce/e70fce2c-c327-acdd-a49b-182a7ec181e4/mzaf_10309733178135175725.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/81/1c/a8/811ca845-9557-9c81-e974-ecae6df3001f/18UMGIM44349.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Princess and the Frog"
      ]
    },
    {
      "name": "Elemental",
      "artist": "Lauv",
      "audio": {
        "itunesId": 1699114322,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/40/54/41405422-8262-2d2a-d9fa-5f4b2b5cf1da/mzaf_16489620103953908879.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/28/78/d8/2878d8b6-91d6-495a-73e0-ae022da66196/23UMGIM84718.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Zootopia",
      "artist": "Shakira",
      "audio": {
        "itunesId": 1440667007,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/28/c8/2d/28c82d58-fe60-4517-a0da-e322fe96e979/mzaf_16490713264143380765.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/fc/ee/c0/fceec0ae-a090-e3c5-4610-6737e64ac37e/00050087343491.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Zootropolis"
      ]
    },
    {
      "name": "Enchanted",
      "artist": "Amy Adams",
      "audio": {
        "itunesId": 1452871166,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/fd/2b/38fd2b3b-4199-a1cb-5ef5-49bacca24b24/mzaf_16575858789041017408.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/da/2f/81/da2f8113-7ed7-5a7d-cbfa-813d495b0046/07PNDIM00704.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cinderella",
      "artist": "Ilene Woods",
      "audio": {
        "itunesId": 1440631603,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/51/a8/9a51a8b4-f852-a190-e4ba-2a5e5579ecdf/mzaf_7904830082881407486.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ce/07/27/ce072765-1c70-324b-1dae-03c51c81cc05/12DMGIM03492.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Jungle Book",
      "artist": "Phil Harris & Bruce Reitherman",
      "audio": {
        "itunesId": 1467938146,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bf/05/b2/bf05b212-7c57-f08d-19ae-5f6d9734aa79/mzaf_2140314652471816418.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/e2/a4/cb/e2a4cba3-a7b3-7948-c5de-2625c00fe267/06PNDIM00019.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Jungle Book"
      ]
    },
    {
      "name": "Mary Poppins",
      "artist": "Julie Andrews & Dick Van Dyke",
      "audio": {
        "itunesId": 1440796668,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4f/a3/8a/4fa38aa4-9f06-6d13-ed88-d76e31c3432f/mzaf_12162048678624997974.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/67/2e/9b/672e9bf3-5683-c815-a11c-891c1ca70afe/00050086070671.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "A Goofy Movie",
      "artist": "Tevin Campbell & Rosie Gaines",
      "audio": {
        "itunesId": 1452864487,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7e/f1/d2/7ef1d2ed-b905-0c25-ee1d-8c24fe2a6497/mzaf_14357766449285111763.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/fb/65/b2/fb65b21a-59f7-d55c-48c2-e2db13409924/00050086070374.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Goofy Movie"
      ]
    },
    {
      "name": "101 Dalmatians",
      "artist": "Bill Lee",
      "audio": {
        "itunesId": 1440670277,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/c4/f6/fec4f6a1-a04f-8fe7-caf9-6e8009aa2aa5/mzaf_18136088250991861546.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/e0/c2/d1e0c2e1-030a-7fa9-2516-bcae2b3b09ad/06PNDIM00016.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "One Hundred and One Dalmatians"
      ]
    },
    {
      "name": "Sleeping Beauty",
      "artist": "Mary Costa & Bill Shirley",
      "audio": {
        "itunesId": 1440670280,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/c7/6d/b7c76d3d-7434-89a3-824b-7aec1fabce0c/mzaf_11285334737733640894.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/e0/c2/d1e0c2e1-030a-7fa9-2516-bcae2b3b09ad/06PNDIM00016.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Putri Tidur"
      ]
    },
    {
      "name": "Peter Pan",
      "artist": "Bobby Driscoll & Kathryn Beaumont",
      "audio": {
        "itunesId": 1440652163,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/51/23/c351236d-ec08-fe72-2ab3-ca601b12b1c0/mzaf_10293170516782666462.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/cd/c9/34/cdc9344b-5ac3-6987-8345-c24bba2fe846/00050086073078.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lady and the Tramp",
      "artist": "George Givot & Bill Thompson",
      "audio": {
        "itunesId": 1440670521,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e7/2f/fa/e72ffac6-be89-8d5f-6887-e93412acfcde/mzaf_5451930211686384877.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/e0/c2/d1e0c2e1-030a-7fa9-2516-bcae2b3b09ad/06PNDIM00016.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Hunchback of Notre Dame",
      "artist": "Tom Hulce & Tony Jay",
      "audio": {
        "itunesId": 1440669780,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8b/11/4b/8b114bc1-5765-b7a9-d7e8-cfb4a3868d2a/mzaf_9394339102607617900.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/d1/e0/c2/d1e0c2e1-030a-7fa9-2516-bcae2b3b09ad/06PNDIM00016.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Hunchback of Notre Dame"
      ]
    },
    {
      "name": "Brother Bear",
      "artist": "Phil Collins",
      "audio": {
        "itunesId": 1440648423,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/10/3d/a6/103da65a-a1cc-fdc4-af40-0949c4321813/mzaf_16763042366625993893.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/89/86/61/898661f7-8d1b-a1b7-944e-784dbfd75a80/00050086012770.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Aristocats",
      "artist": "Scatman Crothers, Phil Harris & Thurl Ravenscroft",
      "audio": {
        "itunesId": 1440669863,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/5a/fd/215afdf4-68ad-1a07-f070-79432307c150/mzaf_722864700714643981.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/42/8a/60/428a60cd-a6b6-be7e-10bb-769d34a681d0/00050086090471.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Aristocats"
      ]
    },
    {
      "name": "Bolt",
      "artist": "Miley Cyrus & John Travolta",
      "audio": {
        "itunesId": 1444117963,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/10/dd/d310dd4a-599c-38e1-c7f7-6e89b57f5ae5/mzaf_11915802141689774779.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e4/13/18/e413182e-6497-bf00-c121-7ecd9bf7b362/00050087130442.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Wish",
      "artist": "Ariana DeBose",
      "audio": {
        "itunesId": 1711879527,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/11/b4/36/11b436e0-df6e-a9c6-1c99-fcd47423cd43/mzaf_4135231375783750933.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a0/81/47/a08147f8-7b24-cd12-f369-be713732f507/23UM1IM21652.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Monsters, Inc.",
      "artist": "Billy Crystal & John Goodman",
      "audio": {
        "itunesId": 1444209180,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/56/b2/ef56b21d-6571-a2d4-42ce-ad1f70e46a28/mzaf_2596331799958604761.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/1c/89/dc/1c89dc90-8df9-d91c-c814-256cf589642b/00050087349691.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Monsters Inc",
        "Monster Inc"
      ]
    },
    {
      "name": "Brave",
      "artist": "Julie Fowlis",
      "audio": {
        "itunesId": 1440807259,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7e/57/03/7e5703e6-c27d-78d2-4681-6ba9d16fc6de/mzaf_15608872814857562904.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/cc/49/48/cc4948e6-2c18-f5ce-1676-48cd8980ee07/00050087244910.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Wreck-It Ralph",
      "artist": "Owl City",
      "audio": {
        "itunesId": 1440624920,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b7/d0/20/b7d020b5-d309-2201-5e99-9b6be4cf1f6c/mzaf_9964805213793837217.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7d/a9/9b/7da99b70-0517-c972-4714-40b6b9119010/12DMGIM03572.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Wreck It Ralph"
      ]
    },
    {
      "name": "Raya and the Last Dragon",
      "artist": "Jhené Aiko",
      "audio": {
        "itunesId": 1554017044,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/46/67/b7466764-f2ee-4906-2013-2b3c0a72b437/mzaf_13944125709623468176.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0e/a2/98/0ea2983f-34ea-db31-1c72-9330c102b951/21UMGIM12702.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Raya"
      ]
    },
    {
      "name": "Onward",
      "artist": "Brandi Carlile",
      "audio": {
        "itunesId": 1499550896,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d9/f3/9d/d9f39d24-e8ef-42f7-46ff-55964652019e/mzaf_16562827198859196095.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/aa/16/38/aa16389d-0b25-e13a-97c8-8cc7a321ca16/20UMGIM11133.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "The Fox and the Hound",
      "artist": "Pearl Bailey",
      "audio": {
        "itunesId": 1463095112,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/53/77/04/537704f2-f593-e993-fc04-9ea516f1e1df/mzaf_834475936136110737.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/81/07/44/810744c9-d87c-a92f-830d-77073b601904/19UMGIM38986.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Fox and the Hound"
      ]
    },
    {
      "name": "Robin Hood",
      "artist": "Roger Miller",
      "audio": {
        "itunesId": 1440788777,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/4b/91/6c4b9135-d482-2ead-a13a-2fcc3ad85fac/mzaf_1391183174815590503.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/d5/13/31/d51331cc-c10c-cebc-28c9-15cac519b9ff/00050087373252.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Up",
      "artist": "Michael Giacchino",
      "audio": {
        "itunesId": 1440617708,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/d5/7a/70d57aab-e4fa-1dc0-a58f-9357e38c567b/mzaf_14650083088179348809.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/03/a1/7b/03a17b02-ec6b-ef7c-1558-b81ea2801139/00050087145095.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Soul",
      "artist": "Jon Batiste",
      "audio": {
        "itunesId": 1543830052,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/62/90/886290e6-c619-5ee6-ecf8-08e061d3a443/mzaf_1867507828182508569.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bc/95/83/bc9583e2-b3dd-359a-e1ba-3c1be0dcae96/20UM1IM11311.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Inside Out",
      "artist": "Michael Giacchino",
      "audio": {
        "itunesId": 1443284535,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ef/18/c9/ef18c98c-1ff1-f572-eddb-0188ee5e7620/mzaf_14803091063265427185.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/a4/cd/2a/a4cd2af6-0b18-f827-b21b-76463d18bc73/00050087325039.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "WALL-E",
      "artist": "Thomas Newman",
      "audio": {
        "itunesId": 1445606413,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cf/82/16/cf821635-fa94-7f0c-a182-c246e53fcada/mzaf_9821078878571299602.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f6/f8/71/f6f8713e-bb7d-3abc-9f36-33cc972017ae/18UMGIM79007.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": [
        "Wall E",
        "WALL·E"
      ]
    },
    {
      "name": "Ratatouille",
      "artist": "Camille",
      "audio": {
        "itunesId": 1443314673,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/10/cf/d310cf8d-0d75-6098-d11a-f7d685819aa5/mzaf_650934313340745889.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/40/1c/50/401c5043-97bf-52fd-939f-4118b72c67b2/00050087105860.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Big Hero 6",
      "artist": "Fall Out Boy",
      "audio": {
        "itunesId": 1440806447,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cc/d4/f2/ccd4f2e7-043a-afc1-705b-6f662575bf23/mzaf_3158763562070326261.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5b/f5/b1/5bf5b1ec-d8e6-e800-6740-67654cb88bf8/00050087311827.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const KPopGen5Category: CategoryMetadata = {
  "name": "K-Pop Gen 5",
  "folder": "k-pop-gen-5",
  "examples": [
    {
      "name": "Magnetic",
      "artist": "ILLIT",
      "audio": {
        "itunesId": 1734500896,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e8/7e/67/e87e6795-4ada-2f65-d562-1fd2a3eddfdf/mzaf_11263458879279601822.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3e/49/1e/3e491e43-4961-21ab-2abe-37fb1c0feb40/196922879227_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "SHEESH",
      "artist": "BABYMONSTER",
      "audio": {
        "itunesId": 1737962890,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e8/0e/20/e80e2080-c1e6-f616-bec0-82fbd530da09/mzaf_402899695312688427.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fb/68/85/fb68856f-4965-5d30-78ea-fe6bb261f4ff/3000px.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "DRIP",
      "artist": "BABYMONSTER",
      "audio": {
        "itunesId": 1773262055,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/49/8d/11498d26-33f8-d33e-9641-0931f48c1530/mzaf_16154189721053536181.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b9/e1/ef/b9e1ef3a-e3eb-8152-e91b-20aca0fc9ffd/BM_DRIP_Digital-Cover_4000.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "BATTER UP",
      "artist": "BABYMONSTER",
      "audio": {
        "itunesId": 1717533942,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/54/6e/a5546eba-d3d3-7711-3408-0c3bd0405ad7/mzaf_1861301686054980706.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/cf/fd/ec/cffdec06-a89b-326f-f897-13a5a7c657f4/BABYMONSTER_BATTER_UP_Cover_4000.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Get A Guitar",
      "artist": "RIIZE",
      "audio": {
        "itunesId": 1702800318,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/11/a0/ff11a013-8cbf-1aa2-50fc-8b0ef84d9061/mzaf_15511379780054688958.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/5d/f4/f05df46a-3490-6b6e-19b7-64ca0d33448a/888735944888.png/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Impossible",
      "artist": "RIIZE",
      "audio": {
        "itunesId": 1764373572,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/e2/88/c0e288b7-53ea-b384-f882-76e5274c7ed9/mzaf_9275760441380204793.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8c/ba/56/8cba5689-8f1b-d00e-480d-4b2a5f78d9cf/888735948763.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "In Bloom",
      "artist": "ZEROBASEONE",
      "audio": {
        "itunesId": 1694484118,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b2/b4/31/b2b43189-00e6-1168-419c-a36ca503ab03/mzaf_15090784475278809828.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/88/54/86/88548618-63ed-4bf1-65dd-51fb0d4f2d57/888272119350_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Sticky",
      "artist": "KISS OF LIFE",
      "audio": {
        "itunesId": 1753900853,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/46/18/9f/46189f37-d2a0-d9f9-163a-5770c8677ad6/mzaf_6146227575934427595.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9b/00/c7/9b00c7e0-2e78-af06-bcfe-89d7a00e5a6d/cover_KM0019987_1.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "plot twist",
      "artist": "TWS",
      "audio": {
        "itunesId": 1723932648,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/8d/97/ac8d9717-2bbf-b1bf-b2e9-476feea6a480/mzaf_11615065500455071115.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/17/bb/d4/17bbd45f-fee7-a9dd-ff01-e7b174cc1462/196922759543_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "If I'm S Can You Be My N?",
      "artist": "TWS",
      "audio": {
        "itunesId": 1751362479,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ea/12/b1/ea12b1bd-8f4c-cd99-1c9b-d7b1338fa90c/mzaf_1805517890383540968.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b3/3e/3c/b33e3c34-4911-a654-7665-474122fccf7d/196922975639_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cherish (My Love)",
      "artist": "ILLIT",
      "audio": {
        "itunesId": 1772790089,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/c5/9d/ffc59d63-bd5d-0b93-4592-2dd7d797de8e/mzaf_7002868842246643213.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e9/20/73/e9207332-1b22-18d0-5d1b-daaf370a4317/198704136962_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Nice Guy",
      "artist": "BOYNEXTDOOR",
      "audio": {
        "itunesId": 1765199947,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/04/c4/ab04c4c6-94de-c4a6-20f8-acda2135af96/mzaf_13993952372532911340.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/25/fe/7a/25fe7a3c-09c5-fedd-418e-42c8d03b115e/198704113956_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Earth Wind & Fire",
      "artist": "BOYNEXTDOOR",
      "audio": {
        "itunesId": 1738692253,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/9b/ac/709bac30-5bad-1794-5869-3e7720f8202d/mzaf_5658452199662629014.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3e/38/bf/3e38bf61-7171-1cfc-7dc4-8e74751f2b6b/196922852268_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "OVERDRIVE",
      "artist": "TWS",
      "audio": {
        "itunesId": 1841775052,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/33/28/b133283f-7aa6-8461-f701-9fbc0f6cb3d0/mzaf_7632951359159156579.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/97/1a/65/971a6558-1373-bf4d-4281-d984f117ea4c/198704698750_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lucky Girl Syndrome",
      "artist": "ILLIT",
      "audio": {
        "itunesId": 1734501146,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/b7/4e/22b74e6f-8297-bcef-7a97-042fd80fb10e/mzaf_10835128423678862503.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3e/49/1e/3e491e43-4961-21ab-2abe-37fb1c0feb40/196922879227_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "FOREVER",
      "artist": "BABYMONSTER",
      "audio": {
        "itunesId": 1753210716,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/17/25/d0172580-1524-824c-7807-4c9e732b9c9b/mzaf_10594737550835540871.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/2a/86/5b2a8611-2005-2287-1981-9edac10b795b/BABYMONSTER_FORVER.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lips Hips Kiss",
      "artist": "KISS OF LIFE",
      "audio": {
        "itunesId": 1816140539,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/21/55/f9/2155f90f-dfbd-00c4-1f03-53c7873466fc/mzaf_3252220469405709713.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f9/43/eb/f943ebb7-ab2d-fdcc-9ab3-f72b6a49d7b0/8804775400384.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Honestly",
      "artist": "RIIZE",
      "audio": {
        "itunesId": 1742276110,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e6/5f/8a/e65f8aba-dda1-cad9-344b-bf47d96ad091/mzaf_7783020147070821777.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/81/9b/37/819b37c6-5b72-2549-a431-916e608ffa76/888735947469.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "little monster",
      "artist": "ILLIT",
      "audio": {
        "itunesId": 1817427558,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/a6/e0/cda6e08c-20bf-1a8c-92a9-753bb387544f/mzaf_12478802214767530774.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e4/bc/4d/e4bc4da3-0013-9949-8e54-0eede523f9d4/198704525001_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Get Loud",
      "artist": "KISS OF LIFE",
      "audio": {
        "itunesId": 1773345353,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/80/19/278019fe-2331-b6a0-e13d-6adf2ffb0a4d/mzaf_7368006661078883283.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dd/70/86/dd70863e-2571-25cd-d1eb-c44a5cdba57f/cover_KM0020274_1.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const KPopGen4Category: CategoryMetadata = {
  "name": "K-Pop Gen 4",
  "folder": "k-pop-gen-4",
  "examples": [
    {
      "name": "Super Shy",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1692686518,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/0c/47/a00c4790-3bbe-c669-fc8b-d8779508b512/mzaf_4170831274187670095.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/63/e5/e2/63e5e2e4-829b-924d-a1dc-8058a1d69bd4/196922462702_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hype Boy",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1635469851,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/f3/08/85f30899-e93c-35e2-4742-df57fc2d3552/mzaf_14134842621180071043.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/4e/64/34/4e64344b-3ac6-c503-2c41-257a15401416/192641873096_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ditto",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1657231962,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/72/66/8572665a-d35f-ce5d-43c5-9ae4b69b4b46/mzaf_2317272666428796662.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f6/29/42/f629426e-92fe-535c-cbe4-76e70850819b/196922287107_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "OMG",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1659513445,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a7/d4/4a/a7d44a6d-0044-36dc-4061-a90fb469c849/mzaf_14382190698601624004.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/48/96/08/4896085e-b550-cb0a-3e5b-1f203521cb82/196922265464_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Attention",
      "artist": "NewJeans",
      "audio": {
        "itunesId": 1635469694,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/13/33/80/13338088-6e32-3cb4-818b-d3d5b4d46c60/mzaf_6427935611641023860.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/4e/64/34/4e64344b-3ac6-c503-2c41-257a15401416/192641873096_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Love Dive",
      "artist": "IVE",
      "audio": {
        "itunesId": 1616804152,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/71/d4/b171d4a4-0446-b7d6-d778-7de6ee31f779/mzaf_13755854455583478875.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/67/f8/16/67f8164a-bfc2-f29b-e241-800426a968ef/cover_KM0015013_1.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "After LIKE",
      "artist": "IVE",
      "audio": {
        "itunesId": 1639416903,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/78/11/af78116e-4e31-2cf6-faf6-e62ca99d7196/mzaf_4773771462355548204.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/01/f5/0a/01f50af1-89da-cb51-a809-c613600451e9/196925429900.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Next Level",
      "artist": "aespa",
      "audio": {
        "itunesId": 1567326688,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/43/1e/0a/431e0a24-2c04-e738-2632-87462a20984d/mzaf_3158159453623406671.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/60/8d/ac/608dacc2-d6d6-462d-26f0-d693e4364751/artwork.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Savage",
      "artist": "aespa",
      "audio": {
        "itunesId": 1587844525,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/a7/dd/a4a7dd1e-f863-9859-c7bc-b187878851e3/mzaf_12453525985007448400.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/51/f7/85/51f7852b-7602-136b-ac15-8b3878260c64/4000aespa_M01_Savage_DC.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Spicy",
      "artist": "aespa",
      "audio": {
        "itunesId": 1685400184,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/c1/14/d1c11426-0640-3175-6150-d5a3624215bb/mzaf_10974603736747457612.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/af/2c/6d/af2c6d62-0ebc-2dff-17b3-8eeb2b3986a0/888735943621.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Supernova",
      "artist": "aespa",
      "audio": {
        "itunesId": 1773694544,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f6/cc/58/f6cc5863-c60a-caac-e7f8-bd66b414a917/mzaf_8631809138360097160.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/7e/e0/507ee09f-ccfd-1e3c-af90-ca5e92b1221b/00888735949869_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "God's Menu",
      "artist": "Stray Kids",
      "audio": {
        "itunesId": 1608257484,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/67/b5/a867b513-b087-a390-e9b1-350febedc14e/mzaf_16854150010543181420.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/51/d8/58/51d858b1-94df-2047-d2b4-0378ca0cd9db/192641939440_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "MANIAC",
      "artist": "Stray Kids",
      "audio": {
        "itunesId": 1609666702,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/e4/89/04e489bd-8a33-acfe-57be-0844edf265f8/mzaf_11305708896132760035.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/54/5f/6d/545f6deb-89de-9f08-4ad0-b8d4136a0911/192641947902_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "CASE 143",
      "artist": "Stray Kids",
      "audio": {
        "itunesId": 1644436109,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/ad/97/39ad97c4-b6eb-6dc5-bcb7-86b6a5f294b0/mzaf_1058898013020560292.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b9/bc/58/b9bc58ce-2d5e-74a5-c1da-9c8e596a6625/738676860030_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "ANTIFRAGILE",
      "artist": "LE SSERAFIM",
      "audio": {
        "itunesId": 1647830390,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9c/5b/33/9c5b33cb-f6c0-1cf5-61c4-ac465bce2b7b/mzaf_16974808219393622487.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c8/79/da/c879dadf-db1e-95a5-caf5-b18c7c81d2b6/192641874413_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "UNFORGIVEN",
      "artist": "LE SSERAFIM",
      "audio": {
        "itunesId": 1682502472,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/05/0c/fd050c13-7a38-55fd-3d97-ca5f976915b1/mzaf_9965317674295586639.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/27/13/c3/2713c389-4f01-b5e7-59f5-3204b37cb594/196922444470_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "WANNABE",
      "artist": "ITZY",
      "audio": {
        "itunesId": 1608253214,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ac/3b/4e/ac3b4ed6-eedb-58a3-9dd1-f3ae260d6bb3/mzaf_6540732533273065104.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/40/b0/1a/40b01aff-1aa6-5dda-4263-00384501ae35/192641939570_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "TOMBOY",
      "artist": "(G)I-DLE",
      "audio": {
        "itunesId": 1802621240,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/37/14/da3714a4-b9cd-78ea-590e-bae5af9f3856/mzaf_9300426931010299319.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4c/da/91/4cda91b0-6fa2-805e-fd1a-e89bf87bb969/8804775250422.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Queencard",
      "artist": "(G)I-DLE",
      "audio": {
        "itunesId": 1802620989,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/40/a5/4540a5a8-906d-718e-6681-86c8b4c0c019/mzaf_1989940222119268016.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7b/59/56/7b59565a-c6bd-a615-9cc2-955cb8481dfb/8804775254703.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cupid",
      "artist": "FIFTY FIFTY",
      "audio": {
        "itunesId": 1762365714,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/34/e3/8934e3f9-28bf-fae8-d862-7fafc9a7bec5/mzaf_15174989071406241005.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6b/2e/aa/6b2eaa77-af21-4b0d-5ae0-2062cbf44e55/196872355437.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

const KPopGen3Category: CategoryMetadata = {
  "name": "K-Pop Gen 3",
  "folder": "k-pop-gen-3",
  "examples": [
    {
      "name": "Dynamite",
      "artist": "BTS",
      "audio": {
        "itunesId": 1596532400,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/a0/a6/a3a0a6b5-4715-b872-1aff-21e42634d9cd/mzaf_7224423421767640589.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/22/f3/8f/22f38fb9-1690-326a-d891-7aa946c2b06f/195497623273_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Butter",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627575769,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/80/c8/46/80c84615-efb7-b538-d818-226cf7803358/mzaf_11498582023380901573.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Spring Day",
      "artist": "BTS",
      "audio": {
        "itunesId": 1596529381,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ba/76/d5/ba76d586-0dac-c800-f08d-467aef7dc9c0/mzaf_12707603572181808804.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ce/fb/eb/cefbebd4-d53b-8d6c-33cf-2ee55408bd79/8804775077494_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Boy With Luv",
      "artist": "BTS",
      "audio": {
        "itunesId": 1599362618,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8e/af/27/8eaf27fb-839a-81b1-0a41-cf4837aaadcd/mzaf_12870746422625456116.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/bd/68/9b/bd689bf2-ef25-4973-7ecd-7eb4965019c5/195081034713_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Idol",
      "artist": "BTS",
      "audio": {
        "itunesId": 1598730980,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/66/e4/ed66e4b9-85a6-931b-d9f7-cd6728ca4ef5/mzaf_7284917574445292460.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/ff/00/2c/ff002c29-6da9-1a26-16b3-282a73180366/192562871591_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fake Love",
      "artist": "BTS",
      "audio": {
        "itunesId": 1598660938,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/83/6f/0f/836f0f3c-fb8d-a70e-5e77-5c87e2d37d62/mzaf_1406277017641177283.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/02/c5/18/02c518f5-ac06-3321-622e-08d9429fd968/192562556672_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "DNA",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627574962,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/ad/1a/f6ad1a4e-4ecc-3989-69a9-ed63d47efc84/mzaf_5164811125896083762.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Blood Sweat & Tears",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627574672,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/54/b9/0b/54b90b2c-327f-3317-7536-aa73f5dea106/mzaf_672151335337863434.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fire",
      "artist": "BTS",
      "audio": {
        "itunesId": 1598662129,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8c/bf/2b/8cbf2b63-d297-00e1-6151-e38e8035ba39/mzaf_16676068374597282362.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4c/97/6f/4c976f5c-5196-1221-8517-ddfcb0ba514c/8804775070341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dope",
      "artist": "BTS",
      "audio": {
        "itunesId": 1598662124,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/a7/31/d4a73105-0fcf-f07a-08ed-b731f7099b06/mzaf_10558830626272194757.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4c/97/6f/4c976f5c-5196-1221-8517-ddfcb0ba514c/8804775070341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Mic Drop",
      "artist": "BTS",
      "audio": {
        "itunesId": 1596529073,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d5/34/4e/d5344ef2-4172-f2fb-f795-33bcb5f92ff5/mzaf_8639904404038151174.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/34/a5/93/34a59372-3ebd-ae5f-269d-4c9506864d3f/8804775083280_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Not Today",
      "artist": "BTS",
      "audio": {
        "itunesId": 1596529383,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/39/e0/24/39e02451-ba13-9807-35e3-8921d15f6103/mzaf_12585786991020738733.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ce/fb/eb/cefbebd4-d53b-8d6c-33cf-2ee55408bd79/8804775077494_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Save Me",
      "artist": "BTS",
      "audio": {
        "itunesId": 1598662137,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/5a/fe/0d5afe45-3667-b7f7-ef23-29f1c45359df/mzaf_12438044864581460524.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/4c/97/6f/4c976f5c-5196-1221-8517-ddfcb0ba514c/8804775070341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "I Need U",
      "artist": "BTS",
      "audio": {
        "itunesId": 1627574646,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/9e/39/0e9e3914-02b3-7b51-bd88-a96df5e63c97/mzaf_7601643093051095680.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/f7/68/9c/f7689ce3-6d41-60cd-62d2-57a91ddf5b9d/196922067341_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Run",
      "artist": "BTS",
      "audio": {
        "itunesId": 1597019681,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/f4/21/1df421d6-f605-7dde-b465-22d9c75d1a79/mzaf_14009721316948722639.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/91/01/ba/9101bac3-c018-7d2e-2613-406dd7e5ddf3/8804775066856_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "DDU-DU DDU-DU",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1551479993,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/55/1e/1a/551e1aca-9847-6730-9c3f-3297ae3605b8/mzaf_5850823266050053080.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5e/5d/c3/5e5dc3a6-797b-dee5-9f51-2dcbf447c48e/19UMGIM05046.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "How You Like That",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1533894669,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/b2/b1/8fb2b1a2-2498-9490-82f8-0226abfa9dc9/mzaf_9379484322617408629.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/c3/64/46/c364465f-6271-8aae-93a8-b9979d2befe5/20UMGIM82075.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Kill This Love",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1551479992,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/d1/92/22d1925f-3638-4cba-c638-7195b2778d5e/mzaf_15469869816076925795.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d6/2a/db/d62adbe1-6994-581c-b3b2-aeacafa35c1d/19UMGIM30819.rgb.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Boombayah",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1315917630,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/46/c7/f546c741-3a63-2cbf-f968-a0844d98d00d/mzaf_948908014375762131.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/66/1f/06/661f06a5-a04a-be0a-8683-4ff5123bda1e/blackpink_fin0807.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Whistle",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1315917629,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/97/78/f7/9778f7f0-d582-6625-3761-fac2ef93e444/mzaf_6043625334398001787.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/66/1f/06/661f06a5-a04a-be0a-8683-4ff5123bda1e/blackpink_fin0807.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "As If It's Your Last",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1251249891,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/06/72/3206723c-410f-9612-04b3-cde384fd0738/mzaf_17471377313065427233.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0b/d6/6e/0bd66efc-caba-41e0-7d84-c92e925b1d94/as_if_its_your_last.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Playing With Fire",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1313151080,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/74/e3/b6/74e3b647-3986-866c-e59a-9bcd21335c43/mzaf_10027951624406715481.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/89/eb/82/89eb82a7-52ec-9e02-87e9-fcc0ac7e0377/BLACKPINK_SQUARE2-1.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Stay",
      "artist": "BLACKPINK",
      "audio": {
        "itunesId": 1313151081,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/3b/f2/863bf28c-22ea-1640-0ce2-213791fd5a03/mzaf_4574678869195555853.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/89/eb/82/89eb82a7-52ec-9e02-87e9-fcc0ac7e0377/BLACKPINK_SQUARE2-1.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Cheer Up",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555389973,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/50/30/3d5030a5-41ef-aaeb-0bf4-0c7bad2a75ba/mzaf_2690744486775202166.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7d/46/66/7d4666f3-1dec-c3ae-e81c-1efef0ae5d6b/00602508870033_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "TT",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555401122,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/46/d2/4746d202-db33-8a12-7b0a-294b7ad8179a/mzaf_3164023858517556590.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0e/c5/67/0ec5678b-9070-ac48-f01d-c8af72b92d01/00602508870064_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Fancy",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555390187,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e4/f5/f7/e4f5f7d3-ffff-70e6-69a5-eb8e9263327d/mzaf_3167851399749861261.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/03/76/e6/0376e6f9-f6d8-68f7-ae85-1a4ef17002aa/00602508875229_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "What is Love?",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555401611,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/34/95/af/3495af0a-8f29-3803-2e35-c8a3bf14e364/mzaf_2574144517947344067.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5d/8d/ae/5d8daec6-bf17-9220-6ffb-d69981dd4ef6/00602508874840_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Likey",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555410496,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2b/6e/04/2b6e045c-fb3b-6996-9da7-c52f50ba9ba8/mzaf_15039156265239274593.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/24/de/3e/24de3e0e-e7b0-29a1-1e08-396652a6d0c3/00602508875076_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dance the Night Away",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555401454,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/c0/fd/f5c0fd36-75e3-f179-dbde-b0777d4a575f/mzaf_4606128928435497098.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5d/8d/ae/5d8daec6-bf17-9220-6ffb-d69981dd4ef6/00602508874840_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Yes or Yes",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555395988,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7e/ff/47/7eff47e6-4fdc-804a-5e98-ede501a1911e/mzaf_2565430793752940293.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/ad/f3/09/adf3092c-d3b6-baaf-9c12-decbb94b28a2/00602508875175_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Feel Special",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1556087008,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/14/4d/8f144d3e-2064-debe-445f-f7d62714beaa/mzaf_1892723014686349236.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/75/bb/cc/75bbcc8c-bc12-983b-196f-bb6e355cc978/00602508875281_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Signal",
      "artist": "TWICE",
      "audio": {
        "itunesId": 1555393689,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/80/6a/3f/806a3fe0-57a6-37e7-adc5-5e1a71b000f7/mzaf_25626361683831017.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/9e/42/da/9e42da6c-dbe6-285b-4e07-5c48fe03ebf3/00602508870248_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Growl",
      "artist": "EXO",
      "audio": {
        "itunesId": 854908245,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/4a/33/5c4a33ea-7ac7-e4f7-3416-7f7f64f2f26f/mzaf_13482719509545056838.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3a/10/77/3a1077bc-cfb4-dc63-eb69-bf8bc7d7245e/asset.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Love Shot",
      "artist": "EXO",
      "audio": {
        "itunesId": 1446231541,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/70/b5/0d/70b50d39-ec5f-8774-5af5-07f45b9db1a6/mzaf_18100303014437396047.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/41/9a/62/419a621b-bd1a-c9ba-2c77-fe3b233a33b4/EXO_DC.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Call Me Baby",
      "artist": "EXO",
      "audio": {
        "itunesId": 999674734,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d8/02/fc/d802fc0c-21b0-72d8-2c9d-3ba43f26eee6/mzaf_13582738411901632389.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/36/ff/f4/36fff404-6b7d-2fc2-2c99-130686b722e2/224446663322113456.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Ko Ko Bop",
      "artist": "EXO",
      "audio": {
        "itunesId": 1260294772,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0f/c0/b4/0fc0b46c-3ed1-39e6-315f-a48b62103f46/mzaf_1333297652270543684.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e0/e6/45/e0e6457b-98c2-e86a-158f-63f234e62ed7/EXO_04_THE_WAR_DC_KOREAN_Ver.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Monster",
      "artist": "EXO",
      "audio": {
        "itunesId": 1143528059,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/58/a6/4758a6c2-5358-d071-84d3-dd3813e0463a/mzaf_3907431755226631766.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/18/72/72/1872721d-9086-d6a3-b823-06ddd1997096/EXO_03_RE_DIGITAL_COVER-03.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Lotto",
      "artist": "EXO",
      "audio": {
        "itunesId": 1143528055,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/62/82/cc/6282cc62-2491-3ab9-4c56-e97cb351f072/mzaf_16389688234728368212.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/18/72/72/1872721d-9086-d6a3-b823-06ddd1997096/EXO_03_RE_DIGITAL_COVER-03.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Red Flavor",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1256504651,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8e/81/c7/8e81c706-8234-a843-334d-7f2b24ffe5e6/mzaf_2404903883864962137.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9c/0f/10/9c0f107b-5c6a-eb24-c4f6-74661f5f19db/RV-DIGITAL_COVER.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Psycho",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1491888506,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/01/0d/cb/010dcb95-4d2e-c56d-66b6-aa32d244d604/mzaf_10666588273897692200.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/92/5d/da/925ddaf9-1108-ddc9-ce9c-34247d6ffce4/D-Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Bad Boy",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1341259542,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/29/91/862991b4-d7a7-434a-9679-8a180ab28d4f/mzaf_16840933156895189706.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e2/36/4b/e2364b01-f3f9-c67f-7194-81854a14e540/dj.lcmtrdtw.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Peek-A-Boo",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1314275552,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/7e/27/857e27cb-8ec8-8783-1192-aa9df684d7f4/mzaf_14360050700690751103.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e5/43/f8/e543f849-b92d-9812-c7c8-0a2f16126d96/RV_02_DC.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Russian Roulette",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1151001410,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/45/c7/d045c71b-4be8-6e6e-1c5c-501fa2bbfc2f/mzaf_4818509375707820918.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e1/37/87/e1378701-df90-f521-8afb-206a61def29d/rv_m03_digitalcover_4000x4000.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Dumb Dumb",
      "artist": "Red Velvet",
      "audio": {
        "itunesId": 1037732951,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/d0/61/6fd06148-11ef-6cf1-65ca-e0ce7eaf4f69/mzaf_8254656774253000602.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/50/14/73/50147387-10df-0069-2a32-8bad4cdac40d/mzm.mexlgnue.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Don't Wanna Cry",
      "artist": "SEVENTEEN",
      "audio": {
        "itunesId": 1741447460,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/83/c5/a2/83c5a24a-92c8-720d-33bc-3d61c015ee72/mzaf_15663424618444028303.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/69/16/f0691679-835f-8b9b-5baa-292b7e49423f/196922894992_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Very Nice",
      "artist": "SEVENTEEN",
      "audio": {
        "itunesId": 1741447210,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1a/2c/30/1a2c3020-08a8-6d57-add0-9e5ae7a78380/mzaf_2884994483924990947.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/69/16/f0691679-835f-8b9b-5baa-292b7e49423f/196922894992_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Clap",
      "artist": "SEVENTEEN",
      "audio": {
        "itunesId": 1741447474,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/ad/cb/dfadcbd4-7457-4e0a-d706-720c072f5e5e/mzaf_3184798056079073377.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/69/16/f0691679-835f-8b9b-5baa-292b7e49423f/196922894992_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Oh My!",
      "artist": "SEVENTEEN",
      "audio": {
        "itunesId": 1741447487,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/70/0b/c0/700bc05e-5a48-15ff-8faa-e7d563b78c12/mzaf_9232649379866262598.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f0/69/16/f0691679-835f-8b9b-5baa-292b7e49423f/196922894992_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Just Right",
      "artist": "GOT7",
      "audio": {
        "itunesId": 1697531173,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/60/40/e960401f-92ef-9c4a-9713-7d6334cd73d3/mzaf_5133840359912574603.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/2e/70/37/2e703760-ccf2-87fc-0222-7aa9d216d3d4/738676855890_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    },
    {
      "name": "Hard Carry",
      "artist": "GOT7",
      "audio": {
        "itunesId": 1697825185,
        "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/da/57/5cda5712-84f8-573b-91da-81a59aee42da/mzaf_4972978603427868257.plus.aac.p.m4a",
        "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/81/07/5f/81075f82-11e0-57d8-ac66-ef0ebef56ae0/738676856538_Cover.jpg/100x100bb.jpg"
      },
      "alternatives": []
    }
  ]
};

export const CATEGORY_METADATA: Record<Category, CategoryMetadata> = {
  "K-Pop Gen 5": KPopGen5Category,
  "K-Pop Gen 4": KPopGen4Category,
  "K-Pop Gen 3": KPopGen3Category,

  "Film Disney": FilmDisneyCategory,
  "Soundtrack Film": SoundtrackFilmCategory,
  "Jakarta Districts": JakartaDistrictsCategory,
  "Tebak Idol K-Pop Cowo": KPopIdolCowoCategory,
  "Tebak Idol K-Pop Cewe": KPopIdolCeweCategory,

  "Airport Codes": AirportCodesCategory,
  "Amusement Parks": AmusementParksCategory,
  "Fruits": FruitsCategory,
  Apps: AppsCategory,
  "Board games": BoardGamesCategory,
  Books: BooksCategory,
  "Brand slogans": BrandSlogansCategory,
  "Broadway shows": BroadwayShowsCategory,
  "Chicago tourist stuff": ChicagoTouristStuffCategory,
  "City Skylines": CitySkylinesCategory,
  Comedians: ComediansCategory,
  "Disney Channel Original Movies": DisneyChannelOriginalMoviesCategory,
  "Disney characters": DisneyCharactersCategory,
  Dogs: DogsCategory,
  "Fair foods": FairFoodsCategory,
  "Famous people who died before turning 30":
    FamousPeopleWhoDiedBeforeTurning30Category,
  "Fast food chains": FastFoodChainsCategory,
  Fridge: FridgeCategory,
  Garage: GarageCategory,
  "Harry Potter characters": HarryPotterCharactersCategory,
  Holidays: HolidaysCategory,
  Horses: HorsesCategory,
  "Junk drawer": JunkDrawerCategory,
  "Kitchen gadgets": KitchenGadgetsCategory,
  Laundry: LaundryCategory,
  Math: MathCategory,
  "MLB Teams": MlbTeamsCategory,
  Movies: MoviesCategory,
  "NBA Teams": NbaTeamsCategory,
  "NFL Teams": NflTeamsCategory,
  "NHL Teams": NhlTeamsCategory,
  "Pop divas": PopDivasCategory,
  Pokemon: PokemonCategory,
  "Pool Equipment": PoolEquipmentCategory,
  "Reality tv shows": RealityTvShowsCategory,
  "Rom Coms": RomComsCategory,
  "Spirit Halloween Catalogue": SpiritHalloweenCatalogueCategory,
  Sports: SportsCategory,
  States: StatesCategory,
  Superheros: SuperherosCategory,
  "Taylor Swift Lyrics": TaylorSwiftLyricsCategory,
  "Guess That Sinetron!": GuessThatSinetronCategory,
  "Hipdut Hits!": HipdutHitsCategory,
  "Anime Openings": WorkbookMusicCategory0,
  "Disney Channel Hits": WorkbookMusicCategory1,
  "Wedding Songs": WorkbookMusicCategory2,
  "Sinetron OST": WorkbookMusicCategory3,
  "Indonesian Indie": WorkbookMusicCategory4,
  "K-Pop Hits": WorkbookMusicCategory5,
  "Lagu Galau": WorkbookMusicCategory6,
  "Finish That WhatsApp Sticker!": WhatsAppStickerCategory,
  "Name That Gen Z Star!": GenZStarsCategory,
  "Pop Music: Guess the Artist": PopMusicGuessArtistCategory,
  "Taylor Swift: Complete the Song Title": TaylorSwiftCompleteTitleCategory,
  "The Office": TheOfficeCategory,
  Thanksgiving: ThanksgivingCategory,
  "Video Game Characters": VideoGameCharactersCategory,
  "Video Games": VideoGamesCategory,
  "Valorant": ValorantCategory,
  "Time Tables": TimesTablesCategory,
  "Anime": AnimeCategory,
  "Minecraft": MinecraftCategory,
  "EU Flags": EuropeanFlagsCategory,
  "Tebak Lagu": TebakLaguCategory,
  "Top Hits All Time": TopHitsAllTimeCategory,
  "Top K-Pop All Time": TopKPopAllTimeCategory,
  "Top Rock All Time": TopRockAllTimeCategory,
  "Top 50 Global Hits": Top50GlobalHitsCategory,
  "X-BLEND #10": XBlend10Category,
};
