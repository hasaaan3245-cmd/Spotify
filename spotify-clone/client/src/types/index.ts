// User types
export interface User {
  id: string;
  username: string;
  email: string;
  profilePicture: string;
  isPremium: boolean;
  likedSongs: string[];
  downloadedSongs: string[];
  playlists: Playlist[];
}

// Song types
export interface Song {
  _id: string;
  title: string;
  artist: string;
  album?: string;
  genre: 'English' | 'Punjabi' | 'Bollywood' | 'Pop' | 'Rock' | 'Hip-Hop' | 'Electronic' | 'Other';
  duration: number; // in seconds
  audioUrl: string;
  coverImage: string;
  releaseYear?: number;
  playCount: number;
  likes: number;
  isPopular: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// Playlist types
export interface Playlist {
  _id: string;
  name: string;
  songs: Song[];
  createdAt: string;
}

// Auth types
export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

// Player types
export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Song[];
  currentIndex: number;
  isShuffled: boolean;
  isRepeating: 'off' | 'one' | 'all';
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  message: string;
  error?: string;
}

// Component props types
export interface SongCardProps {
  song: Song;
  onPlay: (song: Song) => void;
  onLike?: (song: Song) => void;
  onDownload?: (song: Song) => void;
  isLiked?: boolean;
  showIndex?: boolean;
  index?: number;
}

export interface PlaylistProps {
  playlist: Playlist;
  onPlay: (songs: Song[], index: number) => void;
}

// Search types
export interface SearchResults {
  songs: Song[];
  total: number;
}