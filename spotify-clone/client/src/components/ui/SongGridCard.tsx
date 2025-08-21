import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { Song } from '../../types';
import { usePlayer } from '../../contexts/PlayerContext';

interface SongGridCardProps {
  song: Song;
  onClick?: () => void;
}

const SongGridCard: React.FC<SongGridCardProps> = ({ song, onClick }) => {
  const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
  const [isHovered, setIsHovered] = useState(false);
  
  const isCurrentSong = currentSong?._id === song._id;

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCurrentSong) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  const handleClick = () => {
    onClick?.();
  };

  return (
    <div
      className="bg-spotify-gray bg-opacity-10 hover:bg-opacity-20 rounded-lg p-4 transition-all duration-300 cursor-pointer card-hover group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Cover image */}
      <div className="relative mb-4">
        <div className="aspect-square rounded-lg overflow-hidden bg-spotify-gray shadow-lg">
          <img 
            src={song.coverImage} 
            alt={song.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        {/* Play button overlay */}
        <button
          onClick={handlePlay}
          className={`
            absolute bottom-2 right-2 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center text-black shadow-lg transition-all duration-300 transform
            ${isHovered || isCurrentSong ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}
            hover:scale-105 hover:bg-green-400
          `}
        >
          {isCurrentSong && isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 ml-0.5" />
          )}
        </button>
      </div>

      {/* Song info */}
      <div className="space-y-1">
        <h3 className="font-semibold text-white text-sm truncate group-hover:text-spotify-green transition-colors">
          {song.title}
        </h3>
        <p className="text-spotify-lightgray text-xs truncate">
          {song.artist}
        </p>
        {song.album && (
          <p className="text-spotify-lightgray text-xs truncate opacity-75">
            {song.album}
          </p>
        )}
      </div>

      {/* Genre badge */}
      <div className="mt-2">
        <span className="inline-block bg-spotify-green bg-opacity-20 text-spotify-green text-xs px-2 py-1 rounded-full">
          {song.genre}
        </span>
      </div>
    </div>
  );
};

export default SongGridCard;