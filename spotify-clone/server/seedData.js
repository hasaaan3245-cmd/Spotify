const mongoose = require('mongoose');
const Song = require('./models/Song');
require('dotenv').config();

const sampleSongs = [
  // English Songs
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "English",
    duration: 200,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2020,
    playCount: 1500000,
    likes: 75000,
    isPopular: true,
    tags: ["pop", "synth-pop", "80s"]
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    genre: "English",
    duration: 233,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverImage: "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=300&h=300&fit=crop",
    releaseYear: 2017,
    playCount: 2000000,
    likes: 90000,
    isPopular: true,
    tags: ["pop", "tropical house"]
  },
  {
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    genre: "English",
    duration: 174,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2020,
    playCount: 800000,
    likes: 45000,
    isPopular: true,
    tags: ["pop", "rock"]
  },

  // Punjabi Songs
  {
    title: "295",
    artist: "Sidhu Moose Wala",
    album: "PBX 1",
    genre: "Punjabi",
    duration: 220,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2018,
    playCount: 500000,
    likes: 35000,
    isPopular: true,
    tags: ["punjabi", "hip-hop", "rap"]
  },
  {
    title: "So High",
    artist: "Sidhu Moose Wala",
    album: "PBX 1",
    genre: "Punjabi",
    duration: 198,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2018,
    playCount: 750000,
    likes: 42000,
    isPopular: true,
    tags: ["punjabi", "hip-hop"]
  },
  {
    title: "We Rollin",
    artist: "Shubh",
    album: "Still Rollin",
    genre: "Punjabi",
    duration: 187,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2022,
    playCount: 300000,
    likes: 25000,
    isPopular: true,
    tags: ["punjabi", "hip-hop", "rap"]
  },
  {
    title: "Softly",
    artist: "Karan Aujla",
    album: "BacTHAfucUP",
    genre: "Punjabi",
    duration: 205,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2021,
    playCount: 400000,
    likes: 28000,
    isPopular: true,
    tags: ["punjabi", "hip-hop"]
  },

  // Bollywood Songs
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    album: "Aashiqui 2",
    genre: "Bollywood",
    duration: 262,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2013,
    playCount: 1200000,
    likes: 85000,
    isPopular: true,
    tags: ["bollywood", "romantic", "sad"]
  },
  {
    title: "Raabta",
    artist: "Arijit Singh",
    album: "Agent Vinod",
    genre: "Bollywood",
    duration: 240,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2012,
    playCount: 900000,
    likes: 55000,
    isPopular: true,
    tags: ["bollywood", "romantic"]
  },
  {
    title: "Lut Gaye",
    artist: "Jubin Nautiyal",
    album: "Single",
    genre: "Bollywood",
    duration: 228,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2021,
    playCount: 600000,
    likes: 38000,
    isPopular: true,
    tags: ["bollywood", "romantic", "sad"]
  },
  {
    title: "Humnava Mere",
    artist: "Jubin Nautiyal",
    album: "Hamari Adhuri Kahani",
    genre: "Bollywood",
    duration: 251,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2015,
    playCount: 450000,
    likes: 32000,
    isPopular: true,
    tags: ["bollywood", "romantic"]
  },

  // More English Songs
  {
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    genre: "English",
    duration: 203,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2020,
    playCount: 700000,
    likes: 48000,
    isPopular: true,
    tags: ["pop", "disco", "dance"]
  },
  {
    title: "Good 4 U",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    genre: "English",
    duration: 178,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2021,
    playCount: 650000,
    likes: 41000,
    isPopular: true,
    tags: ["pop", "rock", "alternative"]
  },

  // More Punjabi Songs
  {
    title: "Cheques",
    artist: "Shubh",
    album: "Still Rollin",
    genre: "Punjabi",
    duration: 192,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2022,
    playCount: 280000,
    likes: 22000,
    isPopular: true,
    tags: ["punjabi", "hip-hop"]
  },
  {
    title: "White Brown Black",
    artist: "Karan Aujla",
    album: "BacTHAfucUP",
    genre: "Punjabi",
    duration: 210,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    releaseYear: 2021,
    playCount: 350000,
    likes: 26000,
    isPopular: true,
    tags: ["punjabi", "rap"]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/spotify-clone');
    console.log('Connected to MongoDB');

    // Clear existing songs
    await Song.deleteMany({});
    console.log('Cleared existing songs');

    // Insert sample songs
    await Song.insertMany(sampleSongs);
    console.log(`Inserted ${sampleSongs.length} sample songs`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { sampleSongs, seedDatabase };