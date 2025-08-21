import React, { useState } from 'react';
import { Play, Pause, Heart, Download, MoreHorizontal } from 'lucide-react';
import { Song } from '../../types';
import { usePlayer } from '../../contexts/PlayerContext';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';

interface SongCardProps {
  song: Song;
  index?: number;
  showIndex?: boolean;
  isLiked?: boolean;
  onLikeToggle?: () => void;
}

const SongCard: React.FC<SongCardProps> = ({ 
  song, 
  index, 
  showIndex = false, 
  isLiked = false,
  onLikeToggle 
}) => {
  const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
  const { isAuthenticated } = useAuth();
  const [isHovered, setIsHovered] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const isCurrentSong = currentSong?._id === song._id;

  const handlePlay = () => {
    if (isCurrentSong) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated || isLiking) return;
    
    setIsLiking(true);
    try {
      await apiService.toggleLikeSong(song._id);
      onLikeToggle?.();
    } catch (error) {
      console.error('Error toggling like:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) return;
    
    try {
      const response = await apiService.downloadSong(song._id);
      
      // Create download link
      const link = document.createElement('a');
      link.href = response.downloadUrl;
      link.download = `${song.artist} - ${song.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading song:', error);
    }
  };

  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`
        group flex items-center p-2 rounded-lg hover:bg-spotify-gray hover:bg-opacity-20 transition-all duration-200 cursor-pointer
        ${isCurrentSong ? 'bg-spotify-gray bg-opacity-10' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePlay}
    >
      {/* Index or Play button */}
      <div className="w-8 flex items-center justify-center mr-4">
        {showIndex && !isHovered && !isCurrentSong && (
          <span className="text-sm text-spotify-lightgray">{index! + 1}</span>
        )}
        {(isHovered || isCurrentSong) && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePlay();
            }}
            className="w-6 h-6 flex items-center justify-center text-white hover:text-spotify-green transition-colors"
          >
            {isCurrentSong && isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {/* Song info */}
      <div className="flex items-center min-w-0 flex-1">
        <div className="w-10 h-10 rounded-md overflow-hidden bg-spotify-gray mr-3 flex-shrink-0">
          <img 
            src={song.coverImage} 
            alt={song.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className={`text-sm font-medium truncate ${
            isCurrentSong ? 'text-spotify-green' : 'text-white'
          }`}>
            {song.title}
          </h4>
          <p className="text-xs text-spotify-lightgray truncate">
            {song.artist}
          </p>
        </div>
      </div>

      {/* Album (hidden on mobile) */}
      <div className="hidden md:block flex-1 min-w-0 px-4">
        <p className="text-sm text-spotify-lightgray truncate">
          {song.album || 'Single'}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2">
        {isAuthenticated && (
          <>
            <button
              onClick={handleLike}
              disabled={isLiking}
              className={`p-1 transition-colors ${
                isLiked 
                  ? 'text-spotify-green hover:text-green-400' 
                  : 'text-spotify-lightgray hover:text-white opacity-0 group-hover:opacity-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleDownload}
              className="text-spotify-lightgray hover:text-white transition-colors p-1 opacity-0 group-hover:opacity-100"
            >
              <Download className="h-4 w-4" />
            </button>
          </>
        )}
        
        {/* Duration */}
        <span className="text-sm text-spotify-lightgray w-12 text-right">
          {formatDuration(song.duration)}
        </span>
        
        <button className="text-spotify-lightgray hover:text-white transition-colors p-1 opacity-0 group-hover:opacity-100">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default SongCard;