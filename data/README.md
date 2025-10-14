# Content Data Model

This document describes the data model structure for managing content (podcasts and vlogs) on the KingGen Ministries website.

## Overview

The site uses a JSON-based data model to manage podcast episodes and vlog videos. This approach allows for easy content updates without modifying code, and supports static site generation for optimal performance.

## Directory Structure

```
data/
├── podcasts.json    # Podcast episode data
└── vlogs.json       # Vlog video data

types/
└── content.ts       # TypeScript type definitions
```

## Data Models

### Podcast Episodes

**File:** `data/podcasts.json`

**Type Definition:** `PodcastEpisode` (in `types/content.ts`)

**Schema:**
```typescript
interface PodcastEpisode {
  id: string;              // Unique identifier (e.g., "ep-001")
  title: string;           // Episode title
  description: string;     // Episode description
  spotifyUrl: string;      // Spotify embed URL
  publishDate: string;     // ISO date string (YYYY-MM-DD)
  duration?: string;       // Optional duration (e.g., "32:45")
}
```

**Example:**
```json
{
  "id": "ep-001",
  "title": "Faith and Foundations",
  "description": "An introduction to the ministry...",
  "spotifyUrl": "https://open.spotify.com/embed/episode/...",
  "publishDate": "2025-01-15",
  "duration": "32:45"
}
```

### Vlog Videos

**File:** `data/vlogs.json`

**Type Definition:** `VlogVideo` (in `types/content.ts`)

**Schema:**
```typescript
interface VlogVideo {
  id: string;              // Unique identifier (e.g., "vlog-001")
  title: string;           // Video title
  description: string;     // Video description
  youtubeUrl: string;      // YouTube embed URL
  publishDate: string;     // ISO date string (YYYY-MM-DD)
  thumbnail?: string;      // Optional thumbnail URL
}
```

**Example:**
```json
{
  "id": "vlog-001",
  "title": "Welcome to KingGen Ministries",
  "description": "A warm welcome and introduction...",
  "youtubeUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "publishDate": "2025-01-10"
}
```

## Adding New Content

### Adding a Podcast Episode

1. Open `data/podcasts.json`
2. Add a new object to the array following the schema above
3. Ensure the `id` is unique
4. Use the Spotify share feature to get the embed URL
5. Save the file - the changes will be included in the next build

### Adding a Vlog Video

1. Open `data/vlogs.json`
2. Add a new object to the array following the schema above
3. Ensure the `id` is unique
4. Get the YouTube embed URL from the video's share options
5. Save the file - the changes will be included in the next build

## Implementation Details

- **Static Generation:** Content is loaded at build time, ensuring fast page loads
- **Type Safety:** TypeScript types ensure data consistency
- **Sorting:** Content is displayed in the order it appears in the JSON files
- **Date Formatting:** Dates are formatted as "Month Day, Year" (e.g., "January 15, 2025")

## Future Enhancements

Potential improvements to the data model:

- Add categories/tags for filtering content
- Add featured/pinned content flags
- Support for multiple podcast platforms (Apple Podcasts, etc.)
- Add search functionality
- Implement pagination for large content libraries
- Add RSS feed generation
- Support for draft/published status
