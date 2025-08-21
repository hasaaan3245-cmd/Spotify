import React, { useState, useEffect, useCallback } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import SongCard from '../ui/SongCard';
import SongGridCard from '../ui/SongGridCard';
import GenreCard from '../ui/GenreCard';
import LoadingSpinner from '../ui/LoadingSpinner';
import { Song } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { debounce } from '../../utils/debounce';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [trendingSongs, setTrendingSongs] = useState<Song[]>([]);

  const { user } = useAuth();

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const searchResults = await apiService.searchSongs(searchQuery, 20);
        setResults(searchResults);
        
        // Add to recent searches
        const newRecentSearches = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
        setRecentSearches(newRecentSearches);
        localStorage.setItem('spotify_recent_searches', JSON.stringify(newRecentSearches));
      } catch (err) {
        setError('Failed to search songs');
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 300),
    [recentSearches]
  );

  // Load recent searches and trending songs on mount
  useEffect(() => {
    const savedSearches = localStorage.getItem('spotify_recent_searches');
    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }

    // Load trending songs for browse section
    const loadTrending = async () => {
      try {
        const trending = await apiService.getTrendingSongs(12);
        setTrendingSongs(trending);
      } catch (err) {
        console.error('Error loading trending songs:', err);
      }
    };
    
    loadTrending();
  }, []);

  // Handle search input change
  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const clearQuery = () => {
    setQuery('');
    setResults([]);
    setError(null);
  };

  const handleRecentSearch = (searchTerm: string) => {
    setQuery(searchTerm);
  };

  const removeRecentSearch = (searchTerm: string) => {
    const newRecentSearches = recentSearches.filter(s => s !== searchTerm);
    setRecentSearches(newRecentSearches);
    localStorage.setItem('spotify_recent_searches', JSON.stringify(newRecentSearches));
  };

  const genres = [
    { name: 'English', color: '#1DB954' },
    { name: 'Punjabi', color: '#E22134' },
    { name: 'Bollywood', color: '#FF6B35' },
    { name: 'Pop', color: '#8E44AD' },
    { name: 'Rock', color: '#E74C3C' },
    { name: 'Hip-Hop', color: '#F39C12' },
    { name: 'Electronic', color: '#3498DB' },
    { name: 'Other', color: '#95A5A6' }
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Search Header */}
      <div className="max-w-md">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-spotify-lightgray" />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={query}
            onChange={handleQueryChange}
            className="w-full pl-12 pr-12 py-3 bg-white text-black rounded-full focus:outline-none focus:ring-2 focus:ring-spotify-green placeholder-gray-500"
          />
          {query && (
            <button
              onClick={clearQuery}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Search Results */}
      {query && (
        <div>
          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="md" text="Searching..." />
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-400 mb-4">{error}</p>
              <button 
                onClick={() => debouncedSearch(query)}
                className="bg-spotify-green text-black px-6 py-2 rounded-full font-semibold hover:bg-green-400 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : results.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">
                Search results for "{query}"
              </h2>
              
              {/* Top Result */}
              {results[0] && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-white mb-4">Top result</h3>
                  <div className="max-w-sm">
                    <SongGridCard song={results[0]} />
                  </div>
                </div>
              )}

              {/* All Results */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Songs</h3>
                <div className="bg-spotify-gray bg-opacity-10 rounded-lg p-4">
                  <div className="space-y-1">
                    {results.map((song, index) => (
                      <SongCard
                        key={song._id}
                        song={song}
                        index={index}
                        showIndex={false}
                        isLiked={user?.likedSongs.includes(song._id)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : query ? (
            <div className="text-center py-12">
              <p className="text-spotify-lightgray text-lg">
                No results found for "{query}"
              </p>
              <p className="text-spotify-lightgray text-sm mt-2">
                Try searching for something else
              </p>
            </div>
          ) : null}
        </div>
      )}

      {/* Browse Section (when not searching) */}
      {!query && (
        <div className="space-y-8">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Recent searches</h2>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search) => (
                  <div
                    key={search}
                    className="flex items-center bg-spotify-gray bg-opacity-20 rounded-full px-4 py-2 group"
                  >
                    <button
                      onClick={() => handleRecentSearch(search)}
                      className="text-white hover:text-spotify-green transition-colors mr-2"
                    >
                      {search}
                    </button>
                    <button
                      onClick={() => removeRecentSearch(search)}
                      className="text-spotify-lightgray hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Browse All */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {genres.map((genre) => (
                <GenreCard
                  key={genre.name}
                  genre={genre.name}
                  color={genre.color}
                />
              ))}
            </div>
          </section>

          {/* Trending */}
          {trendingSongs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Trending</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {trendingSongs.map((song) => (
                  <SongGridCard key={song._id} song={song} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;