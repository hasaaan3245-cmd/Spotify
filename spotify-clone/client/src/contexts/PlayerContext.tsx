import React, { createContext, useContext, useReducer, useRef, useEffect, ReactNode } from 'react';
import { Song, PlayerState } from '../types';
import apiService from '../services/api';

// Player actions
type PlayerAction =
  | { type: 'SET_CURRENT_SONG'; payload: Song }
  | { type: 'SET_QUEUE'; payload: { songs: Song[]; currentIndex: number } }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'NEXT' }
  | { type: 'PREVIOUS' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'TOGGLE_SHUFFLE' }
  | { type: 'TOGGLE_REPEAT' }
  | { type: 'SET_CURRENT_INDEX'; payload: number };

// Initial state
const initialState: PlayerState = {
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  queue: [],
  currentIndex: 0,
  isShuffled: false,
  isRepeating: 'off',
};

// Player reducer
const playerReducer = (state: PlayerState, action: PlayerAction): PlayerState => {
  switch (action.type) {
    case 'SET_CURRENT_SONG':
      return {
        ...state,
        currentSong: action.payload,
      };
    case 'SET_QUEUE':
      return {
        ...state,
        queue: action.payload.songs,
        currentIndex: action.payload.currentIndex,
        currentSong: action.payload.songs[action.payload.currentIndex] || null,
      };
    case 'PLAY':
      return {
        ...state,
        isPlaying: true,
      };
    case 'PAUSE':
      return {
        ...state,
        isPlaying: false,
      };
    case 'NEXT':
      const nextIndex = state.isShuffled 
        ? Math.floor(Math.random() * state.queue.length)
        : (state.currentIndex + 1) % state.queue.length;
      return {
        ...state,
        currentIndex: nextIndex,
        currentSong: state.queue[nextIndex] || null,
      };
    case 'PREVIOUS':
      const prevIndex = state.isShuffled
        ? Math.floor(Math.random() * state.queue.length)
        : state.currentIndex === 0 
          ? state.queue.length - 1 
          : state.currentIndex - 1;
      return {
        ...state,
        currentIndex: prevIndex,
        currentSong: state.queue[prevIndex] || null,
      };
    case 'SET_VOLUME':
      return {
        ...state,
        volume: Math.max(0, Math.min(1, action.payload)),
      };
    case 'SET_CURRENT_TIME':
      return {
        ...state,
        currentTime: action.payload,
      };
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload,
      };
    case 'TOGGLE_SHUFFLE':
      return {
        ...state,
        isShuffled: !state.isShuffled,
      };
    case 'TOGGLE_REPEAT':
      const repeatModes: ('off' | 'one' | 'all')[] = ['off', 'all', 'one'];
      const currentModeIndex = repeatModes.indexOf(state.isRepeating);
      const nextModeIndex = (currentModeIndex + 1) % repeatModes.length;
      return {
        ...state,
        isRepeating: repeatModes[nextModeIndex],
      };
    case 'SET_CURRENT_INDEX':
      return {
        ...state,
        currentIndex: action.payload,
        currentSong: state.queue[action.payload] || null,
      };
    default:
      return state;
  }
};

// Player context interface
interface PlayerContextType extends PlayerState {
  audioRef: React.RefObject<HTMLAudioElement>;
  playSong: (song: Song, queue?: Song[], index?: number) => void;
  playQueue: (songs: Song[], startIndex?: number) => void;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  setVolume: (volume: number) => void;
  seekTo: (time: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (index: number) => void;
}

// Create context
const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

// Player provider props
interface PlayerProviderProps {
  children: ReactNode;
}

// Player provider component
export const PlayerProvider: React.FC<PlayerProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(playerReducer, initialState);
  const audioRef = useRef<HTMLAudioElement>(new Audio());

  // Update audio element when current song changes
  useEffect(() => {
    const audio = audioRef.current;
    if (state.currentSong) {
      audio.src = state.currentSong.audioUrl;
      audio.volume = state.volume;
      
      if (state.isPlaying) {
        audio.play().catch(console.error);
      }

      // Increment play count
      apiService.incrementPlayCount(state.currentSong._id).catch(console.error);
    }
  }, [state.currentSong]);

  // Handle play/pause state changes
  useEffect(() => {
    const audio = audioRef.current;
    if (state.isPlaying) {
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  }, [state.isPlaying]);

  // Handle volume changes
  useEffect(() => {
    audioRef.current.volume = state.volume;
  }, [state.volume]);

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      dispatch({ type: 'SET_CURRENT_TIME', payload: audio.currentTime });
    };

    const handleLoadedMetadata = () => {
      dispatch({ type: 'SET_DURATION', payload: audio.duration });
    };

    const handleEnded = () => {
      if (state.isRepeating === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else if (state.isRepeating === 'all' || state.currentIndex < state.queue.length - 1) {
        dispatch({ type: 'NEXT' });
      } else {
        dispatch({ type: 'PAUSE' });
      }
    };

    const handlePlay = () => {
      dispatch({ type: 'PLAY' });
    };

    const handlePause = () => {
      dispatch({ type: 'PAUSE' });
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [state.isRepeating, state.currentIndex, state.queue.length]);

  // Player functions
  const playSong = (song: Song, queue?: Song[], index?: number) => {
    if (queue) {
      const songIndex = index !== undefined ? index : queue.findIndex(s => s._id === song._id);
      dispatch({ 
        type: 'SET_QUEUE', 
        payload: { songs: queue, currentIndex: songIndex >= 0 ? songIndex : 0 } 
      });
    } else {
      dispatch({ type: 'SET_CURRENT_SONG', payload: song });
      dispatch({ type: 'SET_QUEUE', payload: { songs: [song], currentIndex: 0 } });
    }
    dispatch({ type: 'PLAY' });
  };

  const playQueue = (songs: Song[], startIndex: number = 0) => {
    dispatch({ 
      type: 'SET_QUEUE', 
      payload: { songs, currentIndex: startIndex } 
    });
    dispatch({ type: 'PLAY' });
  };

  const togglePlay = () => {
    if (state.isPlaying) {
      dispatch({ type: 'PAUSE' });
    } else {
      dispatch({ type: 'PLAY' });
    }
  };

  const nextSong = () => {
    dispatch({ type: 'NEXT' });
  };

  const previousSong = () => {
    dispatch({ type: 'PREVIOUS' });
  };

  const setVolume = (volume: number) => {
    dispatch({ type: 'SET_VOLUME', payload: volume });
  };

  const seekTo = (time: number) => {
    audioRef.current.currentTime = time;
    dispatch({ type: 'SET_CURRENT_TIME', payload: time });
  };

  const toggleShuffle = () => {
    dispatch({ type: 'TOGGLE_SHUFFLE' });
  };

  const toggleRepeat = () => {
    dispatch({ type: 'TOGGLE_REPEAT' });
  };

  const addToQueue = (song: Song) => {
    const newQueue = [...state.queue, song];
    dispatch({ 
      type: 'SET_QUEUE', 
      payload: { songs: newQueue, currentIndex: state.currentIndex } 
    });
  };

  const removeFromQueue = (index: number) => {
    const newQueue = state.queue.filter((_, i) => i !== index);
    let newCurrentIndex = state.currentIndex;
    
    if (index < state.currentIndex) {
      newCurrentIndex = state.currentIndex - 1;
    } else if (index === state.currentIndex) {
      newCurrentIndex = Math.min(state.currentIndex, newQueue.length - 1);
    }
    
    dispatch({ 
      type: 'SET_QUEUE', 
      payload: { songs: newQueue, currentIndex: Math.max(0, newCurrentIndex) } 
    });
  };

  const value: PlayerContextType = {
    ...state,
    audioRef,
    playSong,
    playQueue,
    togglePlay,
    nextSong,
    previousSong,
    setVolume,
    seekTo,
    toggleShuffle,
    toggleRepeat,
    addToQueue,
    removeFromQueue,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};

// Custom hook to use player context
export const usePlayer = (): PlayerContextType => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};