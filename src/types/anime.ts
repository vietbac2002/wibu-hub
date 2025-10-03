import { PaginationData } from "./anime-season";
import { Entry } from "./recommendation";

export interface AnimeImage {
  jpg: {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
  };
  webp: {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
  };
}

export interface EntryAnime {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  webp: {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
  };
  title:string;
}

export interface AnimeData {
  mal_id: number;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  images: AnimeImage;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  synopsis: string | null;
  year: number | null;
  episodes: number | null;
  status: string;
  type: string;
  genres: Array<{ mal_id: number; name: string }>;
  entry: EntryAnime[];
  trailer: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
  } | null;
  relations: Relation[];
}
export interface Relation {
  relation: string
  entry: Entry[]
}
export interface JikanResponse {
  data: AnimeData[];
  pagination: PaginationData
}
