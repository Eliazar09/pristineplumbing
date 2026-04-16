const PEXELS_API_KEY = 'HX6lpZGO3pQmUX1XKKiI7DYLHvnu0JUSjWlIgIHe6bMiZunPISPD1l4Q';
const BASE_URL = 'https://api.pexels.com/v1';
const VIDEO_BASE_URL = 'https://api.pexels.com/videos';

export interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  alt: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
}

export interface PexelsVideoFile {
  id: number;
  quality: string;
  file_type: string;
  link: string;
}

export interface PexelsVideo {
  id: number;
  width: number;
  height: number;
  url: string;
  duration: number;
  video_files: PexelsVideoFile[];
  video_pictures: { id: number; picture: string; nr: number }[];
}

const headers = { Authorization: PEXELS_API_KEY };

export async function searchPhotos(query: string, perPage = 9): Promise<PexelsPhoto[]> {
  try {
    const res = await fetch(
      `${BASE_URL}/search?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=landscape`,
      { headers }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.photos ?? [];
  } catch {
    return [];
  }
}

export async function searchVideos(query: string, perPage = 1): Promise<PexelsVideo[]> {
  try {
    const res = await fetch(
      `${VIDEO_BASE_URL}/search?query=${encodeURIComponent(query)}&per_page=${perPage}&size=large`,
      { headers }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.videos ?? [];
  } catch {
    return [];
  }
}
