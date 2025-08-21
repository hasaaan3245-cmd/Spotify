import React from 'react';
import { useNavigate } from 'react-router-dom';

interface GenreCardProps {
  genre: string;
  color: string;
  image?: string;
}

const GenreCard: React.FC<GenreCardProps> = ({ genre, color, image }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/genre/${genre.toLowerCase()}`);
  };

  return (
    <div
      onClick={handleClick}
      className="relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 aspect-square"
      style={{ backgroundColor: color }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black opacity-30" />
      
      {/* Genre text */}
      <div className="absolute top-4 left-4">
        <h3 className="text-white font-bold text-lg md:text-xl text-shadow">
          {genre}
        </h3>
      </div>

      {/* Background image/icon */}
      {image ? (
        <div className="absolute bottom-0 right-0 transform translate-x-4 translate-y-4 rotate-12">
          <img 
            src={image} 
            alt={genre}
            className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg shadow-lg opacity-80"
          />
        </div>
      ) : (
        <div className="absolute bottom-0 right-0 transform translate-x-4 translate-y-4 rotate-12">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white bg-opacity-20 rounded-lg shadow-lg" />
        </div>
      )}
    </div>
  );
};

export default GenreCard;