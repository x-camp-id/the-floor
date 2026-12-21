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

export const CATEGORY_METADATA: Record<Category, CategoryMetadata> = {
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
