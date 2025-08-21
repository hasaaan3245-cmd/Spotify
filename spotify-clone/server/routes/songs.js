const express = require('express');
const Song = require('../models/Song');
const User = require('../models/User');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Get all songs with optional filtering
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { genre, search, limit = 50, page = 1 } = req.query;
    let query = {};

    // Filter by genre
    if (genre && genre !== 'All') {
      query.genre = genre;
    }

    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }

    const songs = await Song.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort(search ? { score: { $meta: 'textScore' } } : { createdAt: -1 });

    res.json(songs);
  } catch (error) {
    console.error('Error fetching songs:', error);
    res.status(500).json({ message: 'Server error fetching songs' });
  }
});

// Get trending/popular songs
router.get('/trending', async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    const trendingSongs = await Song.find()
      .sort({ playCount: -1, likes: -1 })
      .limit(parseInt(limit));

    res.json(trendingSongs);
  } catch (error) {
    console.error('Error fetching trending songs:', error);
    res.status(500).json({ message: 'Server error fetching trending songs' });
  }
});

// Get songs by genre
router.get('/genre/:genre', async (req, res) => {
  try {
    const { genre } = req.params;
    const { limit = 20 } = req.query;
    
    const songs = await Song.find({ genre })
      .sort({ playCount: -1 })
      .limit(parseInt(limit));

    res.json(songs);
  } catch (error) {
    console.error('Error fetching songs by genre:', error);
    res.status(500).json({ message: 'Server error fetching songs' });
  }
});

// Get single song
router.get('/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    
    if (!song) {
      return res.status(404).json({ message: 'Song not found' });
    }

    res.json(song);
  } catch (error) {
    console.error('Error fetching song:', error);
    res.status(500).json({ message: 'Server error fetching song' });
  }
});

// Increment play count
router.post('/:id/play', async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(
      req.params.id,
      { $inc: { playCount: 1 } },
      { new: true }
    );

    if (!song) {
      return res.status(404).json({ message: 'Song not found' });
    }

    res.json({ message: 'Play count updated', playCount: song.playCount });
  } catch (error) {
    console.error('Error updating play count:', error);
    res.status(500).json({ message: 'Server error updating play count' });
  }
});

// Like/Unlike song
router.post('/:id/like', authenticateToken, async (req, res) => {
  try {
    const songId = req.params.id;
    const userId = req.user._id;

    const user = await User.findById(userId);
    const song = await Song.findById(songId);

    if (!song) {
      return res.status(404).json({ message: 'Song not found' });
    }

    const isLiked = user.likedSongs.includes(songId);

    if (isLiked) {
      // Unlike
      user.likedSongs.pull(songId);
      song.likes = Math.max(0, song.likes - 1);
    } else {
      // Like
      user.likedSongs.push(songId);
      song.likes += 1;
    }

    await user.save();
    await song.save();

    res.json({
      message: isLiked ? 'Song unliked' : 'Song liked',
      isLiked: !isLiked,
      likes: song.likes
    });
  } catch (error) {
    console.error('Error toggling like:', error);
    res.status(500).json({ message: 'Server error toggling like' });
  }
});

// Download song (add to user's downloaded songs)
router.post('/:id/download', authenticateToken, async (req, res) => {
  try {
    const songId = req.params.id;
    const userId = req.user._id;

    const user = await User.findById(userId);
    const song = await Song.findById(songId);

    if (!song) {
      return res.status(404).json({ message: 'Song not found' });
    }

    if (!user.downloadedSongs.includes(songId)) {
      user.downloadedSongs.push(songId);
      await user.save();
    }

    res.json({
      message: 'Song added to downloads',
      downloadUrl: song.audioUrl,
      song: song
    });
  } catch (error) {
    console.error('Error downloading song:', error);
    res.status(500).json({ message: 'Server error downloading song' });
  }
});

// Search songs
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { limit = 20 } = req.query;

    const songs = await Song.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { artist: { $regex: query, $options: 'i' } },
        { album: { $regex: query, $options: 'i' } }
      ]
    }).limit(parseInt(limit));

    res.json(songs);
  } catch (error) {
    console.error('Error searching songs:', error);
    res.status(500).json({ message: 'Server error searching songs' });
  }
});

module.exports = router;