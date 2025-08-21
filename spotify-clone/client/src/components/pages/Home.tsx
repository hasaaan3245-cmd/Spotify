import React, { useState, useEffect } from 'react';
import { Clock, Play } from 'lucide-react';
import SongGridCard from '../ui/SongGridCard';
import SongCard from '../ui/SongCard';
import LoadingSpinner from '../ui/LoadingSpinner';
import GenreCard from '../ui/GenreCard';
import { Song } from '../../types';
import { usePlayer } from '../../contexts/PlayerContext';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';

const Home: React.FC = () => {
  const [trendingSongs, setTrendingSongs] = useState<Song[]>([]);
  const [englishSongs, setEnglishSongs] = useState<Song[]>([]);
  const [punjabiSongs, setPunjabiSongs] = useState<Song[]>([]);
  const [bollywoodSongs, setBollywoodSongs] = useState<Song[]>([]);
  const [recentSongs, setRecentSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { playQueue } = usePlayer();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const [trending, english, punjabi, bollywood, recent] = await Promise.all([
        apiService.getTrendingSongs(8),
        apiService.getSongsByGenre('English', 6),
        apiService.getSongsByGenre('Punjabi', 6),
        apiService.getSongsByGenre('Bollywood', 6),
        apiService.getSongs({ limit: 10 })
      ]);

      setTrendingSongs(trending);
      setEnglishSongs(english);
      setPunjabiSongs(punjabi);
      setBollywoodSongs(bollywood);
      setRecentSongs(recent.slice(0, 10));
    } catch (err) {
      setError('Failed to load music data');
      console.error('Error fetching home data:', err);
    } finally {
      setLoading(false);
    }
  };

  const playAllTrending = () => {
    if (trendingSongs.length > 0) {
      playQueue(trendingSongs, 0);
    }
  };

  const genres = [
    { name: 'English', color: '#1DB954', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
    { name: 'Punjabi', color: '#E22134', image: 'https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=100&h=100&fit=crop' },
    { name: 'Bollywood', color: '#FF6B35', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
    { name: 'Pop', color: '#8E44AD', image: 'https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=100&h=100&fit=crop' },
    { name: 'Rock', color: '#E74C3C', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
    { name: 'Hip-Hop', color: '#F39C12', image: 'https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=100&h=100&fit=crop' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner size="lg" text="Loading your music..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={fetchHomeData}
            className="bg-spotify-green text-black px-6 py-2 rounded-full font-semibold hover:bg-green-400 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      {/* Welcome Section */}
      <section>
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {isAuthenticated ? `Welcome back, ${user?.username}!` : 'Welcome to Spotify'}
          </h1>
          <p className="text-white opacity-90 text-lg">
            Discover new music and enjoy your favorites
          </p>
        </div>
      </section>

      {/* Browse Genres */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Browse by Genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {genres.map((genre) => (
            <GenreCard
              key={genre.name}
              genre={genre.name}
              color={genre.color}
              image={genre.image}
            />
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Trending Now</h2>
          <button
            onClick={playAllTrending}
            className="flex items-center space-x-2 bg-spotify-green text-black px-4 py-2 rounded-full font-semibold hover:bg-green-400 transition-all duration-200"
          >
            <Play className="h-4 w-4" />
            <span>Play All</span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {trendingSongs.map((song) => (
            <SongGridCard key={song._id} song={song} />
          ))}
        </div>
      </section>

      {/* English Hits */}
      {englishSongs.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">English Hits</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {englishSongs.map((song) => (
              <SongGridCard key={song._id} song={song} />
            ))}
          </div>
        </section>
      )}

      {/* Punjabi Vibes */}
      {punjabiSongs.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Punjabi Vibes</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {punjabiSongs.map((song) => (
              <SongGridCard key={song._id} song={song} />
            ))}
          </div>
        </section>
      )}

      {/* Bollywood Classics */}
      {bollywoodSongs.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Bollywood Classics</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {bollywoodSongs.map((song) => (
              <SongGridCard key={song._id} song={song} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Added */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Recently Added</h2>
        <div className="bg-spotify-gray bg-opacity-10 rounded-lg p-4">
          <div className="flex items-center text-spotify-lightgray text-sm mb-4 px-4">
            <div className="w-8 mr-4">#</div>
            <div className="flex-1">Title</div>
            <div className="hidden md:block flex-1">Album</div>
            <div className="w-16 text-right">
              <Clock className="h-4 w-4 inline" />
            </div>
          </div>
          <div className="space-y-1">
            {recentSongs.map((song, index) => (
              <SongCard
                key={song._id}
                song={song}
                index={index}
                showIndex={true}
                isLiked={user?.likedSongs.includes(song._id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;