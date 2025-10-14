/**
 * Type definitions for content data models
 */

export interface PodcastEpisode {
  id: string;
  title: string;
  description: string;
  spotifyUrl: string;
  publishDate: string;
  duration?: string;
}

export interface VlogVideo {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  publishDate: string;
  thumbnail?: string;
}
