const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  artist: {
    type: String,
    required: true,
    trim: true
  },
  album: {
    type: String,
    trim: true
  },
  genre: {
    type: String,
    enum: ['English', 'Punjabi', 'Bollywood', 'Pop', 'Rock', 'Hip-Hop', 'Electronic', 'Other'],
    default: 'Other'
  },
  duration: {
    type: Number, // Duration in seconds
    required: true
  },
  audioUrl: {
    type: String,
    required: true
  },
  coverImage: {
    type: String,
    default: 'https://via.placeholder.com/300/1DB954/FFFFFF?text=Music'
  },
  releaseYear: {
    type: Number,
    min: 1900,
    max: new Date().getFullYear() + 1
  },
  playCount: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  tags: [String],
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for search functionality
songSchema.index({ title: 'text', artist: 'text', album: 'text' });

module.exports = mongoose.model('Song', songSchema);