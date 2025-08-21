const express = require('express');
const User = require('../models/User');
const Song = require('../models/Song');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get user's liked songs
router.get('/liked-songs', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('likedSongs');
    res.json(user.likedSongs);
  } catch (error) {
    console.error('Error fetching liked songs:', error);
    res.status(500).json({ message: 'Server error fetching liked songs' });
  }
});

// Get user's downloaded songs
router.get('/downloaded-songs', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('downloadedSongs');
    res.json(user.downloadedSongs);
  } catch (error) {
    console.error('Error fetching downloaded songs:', error);
    res.status(500).json({ message: 'Server error fetching downloaded songs' });
  }
});

// Create playlist
router.post('/playlists', authenticateToken, async (req, res) => {
  try {
    const { name } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Playlist name is required' });
    }

    const user = await User.findById(req.user._id);
    
    const newPlaylist = {
      name,
      songs: [],
      createdAt: new Date()
    };

    user.playlists.push(newPlaylist);
    await user.save();

    res.status(201).json({
      message: 'Playlist created successfully',
      playlist: newPlaylist
    });
  } catch (error) {
    console.error('Error creating playlist:', error);
    res.status(500).json({ message: 'Server error creating playlist' });
  }
});

// Get user's playlists
router.get('/playlists', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('playlists.songs');
    res.json(user.playlists);
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ message: 'Server error fetching playlists' });
  }
});

// Add song to playlist
router.post('/playlists/:playlistId/songs', authenticateToken, async (req, res) => {
  try {
    const { playlistId } = req.params;
    const { songId } = req.body;

    const user = await User.findById(req.user._id);
    const playlist = user.playlists.id(playlistId);

    if (!playlist) {
      return res.status(404).json({ message: 'Playlist not found' });
    }

    const song = await Song.findById(songId);
    if (!song) {
      return res.status(404).json({ message: 'Song not found' });
    }

    if (!playlist.songs.includes(songId)) {
      playlist.songs.push(songId);
      await user.save();
    }

    res.json({
      message: 'Song added to playlist',
      playlist
    });
  } catch (error) {
    console.error('Error adding song to playlist:', error);
    res.status(500).json({ message: 'Server error adding song to playlist' });
  }
});

// Remove song from playlist
router.delete('/playlists/:playlistId/songs/:songId', authenticateToken, async (req, res) => {
  try {
    const { playlistId, songId } = req.params;

    const user = await User.findById(req.user._id);
    const playlist = user.playlists.id(playlistId);

    if (!playlist) {
      return res.status(404).json({ message: 'Playlist not found' });
    }

    playlist.songs.pull(songId);
    await user.save();

    res.json({
      message: 'Song removed from playlist',
      playlist
    });
  } catch (error) {
    console.error('Error removing song from playlist:', error);
    res.status(500).json({ message: 'Server error removing song from playlist' });
  }
});

// Delete playlist
router.delete('/playlists/:playlistId', authenticateToken, async (req, res) => {
  try {
    const { playlistId } = req.params;

    const user = await User.findById(req.user._id);
    user.playlists.pull(playlistId);
    await user.save();

    res.json({ message: 'Playlist deleted successfully' });
  } catch (error) {
    console.error('Error deleting playlist:', error);
    res.status(500).json({ message: 'Server error deleting playlist' });
  }
});

module.exports = router;