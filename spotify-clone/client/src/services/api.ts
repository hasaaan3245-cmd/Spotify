import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  User, 
  Song, 
  Playlist, 
  AuthResponse, 
  LoginCredentials, 
  RegisterCredentials,
  SearchResults 
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('spotify_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle token expiration
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('spotify_token');
          localStorage.removeItem('spotify_user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/register', credentials);
    return response.data;
  }

  async getProfile(): Promise<User> {
    const response: AxiosResponse<User> = await this.api.get('/auth/profile');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response: AxiosResponse<{ user: User }> = await this.api.put('/auth/profile', data);
    return response.data.user;
  }

  async verifyToken(): Promise<{ valid: boolean; user: User }> {
    const response = await this.api.get('/auth/verify');
    return response.data;
  }

  // Song endpoints
  async getSongs(params?: { genre?: string; search?: string; limit?: number; page?: number }): Promise<Song[]> {
    const response: AxiosResponse<Song[]> = await this.api.get('/songs', { params });
    return response.data;
  }

  async getTrendingSongs(limit: number = 20): Promise<Song[]> {
    const response: AxiosResponse<Song[]> = await this.api.get(`/songs/trending?limit=${limit}`);
    return response.data;
  }

  async getSongsByGenre(genre: string, limit: number = 20): Promise<Song[]> {
    const response: AxiosResponse<Song[]> = await this.api.get(`/songs/genre/${genre}?limit=${limit}`);
    return response.data;
  }

  async getSong(id: string): Promise<Song> {
    const response: AxiosResponse<Song> = await this.api.get(`/songs/${id}`);
    return response.data;
  }

  async incrementPlayCount(id: string): Promise<void> {
    await this.api.post(`/songs/${id}/play`);
  }

  async toggleLikeSong(id: string): Promise<{ isLiked: boolean; likes: number }> {
    const response = await this.api.post(`/songs/${id}/like`);
    return response.data;
  }

  async downloadSong(id: string): Promise<{ downloadUrl: string; song: Song }> {
    const response = await this.api.post(`/songs/${id}/download`);
    return response.data;
  }

  async searchSongs(query: string, limit: number = 20): Promise<Song[]> {
    const response: AxiosResponse<Song[]> = await this.api.get(`/songs/search/${query}?limit=${limit}`);
    return response.data;
  }

  // User library endpoints
  async getLikedSongs(): Promise<Song[]> {
    const response: AxiosResponse<Song[]> = await this.api.get('/users/liked-songs');
    return response.data;
  }

  async getDownloadedSongs(): Promise<Song[]> {
    const response: AxiosResponse<Song[]> = await this.api.get('/users/downloaded-songs');
    return response.data;
  }

  async getPlaylists(): Promise<Playlist[]> {
    const response: AxiosResponse<Playlist[]> = await this.api.get('/users/playlists');
    return response.data;
  }

  async createPlaylist(name: string): Promise<Playlist> {
    const response: AxiosResponse<{ playlist: Playlist }> = await this.api.post('/users/playlists', { name });
    return response.data.playlist;
  }

  async addToPlaylist(playlistId: string, songId: string): Promise<Playlist> {
    const response: AxiosResponse<{ playlist: Playlist }> = await this.api.post(
      `/users/playlists/${playlistId}/songs`, 
      { songId }
    );
    return response.data.playlist;
  }

  async removeFromPlaylist(playlistId: string, songId: string): Promise<Playlist> {
    const response: AxiosResponse<{ playlist: Playlist }> = await this.api.delete(
      `/users/playlists/${playlistId}/songs/${songId}`
    );
    return response.data.playlist;
  }

  async deletePlaylist(playlistId: string): Promise<void> {
    await this.api.delete(`/users/playlists/${playlistId}`);
  }

  // Health check
  async healthCheck(): Promise<{ message: string }> {
    const response = await this.api.get('/health');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;