import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Repeat1,
  Volume2,
  VolumeX,
  Heart,
  Download
} from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';

const PlayerBar: React.FC = () => {
  const { 
    currentSong, 
    isPlaying, 
    volume, 
    currentTime, 
    duration,
    isShuffled,
    isRepeating,
    togglePlay, 
    nextSong, 
    previousSong,
    setVolume,
    seekTo,
    toggleShuffle,
    toggleRepeat
  } = usePlayer();
  
  const { isAuthenticated, user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);

  // Check if current song is liked
  useEffect(() => {
    if (currentSong && user) {
      setIsLiked(user.likedSongs.includes(currentSong._id));
    }
  }, [currentSong, user]);

  // Format time helper
  const formatTime = (time: number): string => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Handle progress bar click
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    seekTo(newTime);
  };

  // Handle volume change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  // Toggle mute
  const toggleMute = () => {
    if (isMuted) {
      setVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  // Handle like toggle
  const handleLikeToggle = async () => {
    if (!currentSong || !isAuthenticated) return;
    
    try {
      const response = await apiService.toggleLikeSong(currentSong._id);
      setIsLiked(response.isLiked);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  // Handle download
  const handleDownload = async () => {
    if (!currentSong || !isAuthenticated) return;
    
    try {
      const response = await apiService.downloadSong(currentSong._id);
      
      // Create download link
      const link = document.createElement('a');
      link.href = response.downloadUrl;
      link.download = `${currentSong.artist} - ${currentSong.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading song:', error);
    }
  };

  if (!currentSong) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-spotify-dark border-t border-spotify-gray border-opacity-20 px-4 py-3 z-40">
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        {/* Song info */}
        <div className="flex items-center space-x-4 min-w-0 w-1/4">
          <div className="w-12 h-12 rounded-md overflow-hidden bg-spotify-gray flex-shrink-0">
            <img 
              src={currentSong.coverImage} 
              alt={currentSong.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-medium text-white truncate">
              {currentSong.title}
            </h4>
            <p className="text-xs text-spotify-lightgray truncate">
              {currentSong.artist}
            </p>
          </div>
          {isAuthenticated && (
            <div className="flex items-center space-x-2">
              <button
                onClick={handleLikeToggle}
                className={`p-1 transition-colors ${
                  isLiked 
                    ? 'text-spotify-green hover:text-green-400' 
                    : 'text-spotify-lightgray hover:text-white'
                }`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleDownload}
                className="text-spotify-lightgray hover:text-white transition-colors p-1"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Player controls */}
        <div className="flex flex-col items-center space-y-2 w-1/2 max-w-md">
          {/* Control buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleShuffle}
              className={`p-1 transition-colors ${
                isShuffled 
                  ? 'text-spotify-green' 
                  : 'text-spotify-lightgray hover:text-white'
              }`}
            >
              <Shuffle className="h-4 w-4" />
            </button>
            
            <button
              onClick={previousSong}
              className="text-spotify-lightgray hover:text-white transition-colors p-1"
            >
              <SkipBack className="h-5 w-5" />
            </button>
            
            <button
              onClick={togglePlay}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" />
              )}
            </button>
            
            <button
              onClick={nextSong}
              className="text-spotify-lightgray hover:text-white transition-colors p-1"
            >
              <SkipForward className="h-5 w-5" />
            </button>
            
            <button
              onClick={toggleRepeat}
              className={`p-1 transition-colors ${
                isRepeating !== 'off' 
                  ? 'text-spotify-green' 
                  : 'text-spotify-lightgray hover:text-white'
              }`}
            >
              {isRepeating === 'one' ? (
                <Repeat1 className="h-4 w-4" />
              ) : (
                <Repeat className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center space-x-2 w-full">
            <span className="text-xs text-spotify-lightgray w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <div 
              className="flex-1 h-1 bg-spotify-gray bg-opacity-30 rounded-full cursor-pointer group"
              onClick={handleProgressClick}
            >
              <div 
                className="h-full bg-spotify-lightgray group-hover:bg-spotify-green rounded-full relative transition-colors"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <span className="text-xs text-spotify-lightgray w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume control */}
        <div className="flex items-center justify-end space-x-2 w-1/4">
          <button
            onClick={toggleMute}
            className="text-spotify-lightgray hover:text-white transition-colors p-1"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-20 h-1 bg-spotify-gray bg-opacity-30 rounded-full appearance-none cursor-pointer slider"
          />
        </div>
      </div>
    </div>
  );
};

export default PlayerBar;