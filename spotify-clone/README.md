# 🎵 Spotify Clone

A complete Spotify clone built with React, Node.js, Express, and MongoDB. Features include music streaming, user authentication, playlists, downloads, and a premium Spotify-like UI.

## ✨ Features

### 🎨 UI/UX
- **Spotify-inspired Design**: Dark theme with premium look and feel
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Mobile-First**: Collapsible sidebar and touch-friendly controls

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected routes and user sessions
- Profile management

### 🎶 Music Player
- Play, pause, next, previous controls
- Shuffle and repeat modes
- Volume control with mute functionality
- Progress bar with seeking
- Real-time play count tracking

### 📱 Core Features
- **Browse Music**: Trending songs, genre-based browsing
- **Search**: Real-time search with recent searches
- **Library**: Liked songs, downloaded music, playlists
- **Downloads**: Download songs for offline listening
- **Genres**: English, Punjabi, Bollywood, and more

### 🎵 Music Library
- Curated collection of English, Punjabi, and Bollywood hits
- Artists: Sidhu Moose Wala, Shubh, Karan Aujla, Arijit Singh, Jubin Nautiyal, and more
- High-quality album artwork and metadata

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Context API** for state management
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

## 📁 Project Structure

```
spotify-clone/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── auth/       # Login/Register forms
│   │   │   ├── layout/     # Layout components
│   │   │   ├── pages/      # Main pages
│   │   │   ├── player/     # Music player components
│   │   │   └── ui/         # Reusable UI components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   └── public/             # Static assets
├── server/                 # Node.js backend
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   └── public/             # Static files
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd spotify-clone
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (client + server)
npm run install-all
```

### 3. Environment Setup

#### Server (.env)
Create `/server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/spotify-clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

#### Client (.env)
Create `/client/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Database Setup
```bash
# Start MongoDB (if running locally)
mongod

# Seed the database with sample songs
cd server
node seedData.js
```

### 5. Run the Application
```bash
# Development mode (runs both client and server)
npm run dev

# Or run separately:
npm run server  # Backend on http://localhost:5000
npm run client  # Frontend on http://localhost:3000
```

## 📱 Usage

### 1. **Browse Without Account**
- View trending songs and browse by genre
- Search for music
- Play songs (limited functionality)

### 2. **Create Account / Login**
- Sign up with email and password
- Login to access full features

### 3. **Music Player**
- Click any song to start playing
- Use bottom player controls for navigation
- Adjust volume and seek through tracks

### 4. **Download Songs**
- Click download button next to any song
- Songs are saved locally for offline access
- View downloaded songs in your library

### 5. **Manage Library**
- Like songs by clicking the heart icon
- Create and manage playlists
- View your music history

## 🎨 Design Features

### Color Scheme
- **Primary Green**: `#1DB954` (Spotify Green)
- **Background Dark**: `#121212`
- **Card Background**: `#191414`
- **Text Gray**: `#B3B3B3`

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Songs
- `GET /api/songs` - Get all songs
- `GET /api/songs/trending` - Get trending songs
- `GET /api/songs/genre/:genre` - Get songs by genre
- `GET /api/songs/search/:query` - Search songs
- `POST /api/songs/:id/play` - Increment play count
- `POST /api/songs/:id/like` - Like/unlike song
- `POST /api/songs/:id/download` - Download song

### User Library
- `GET /api/users/liked-songs` - Get liked songs
- `GET /api/users/downloaded-songs` - Get downloaded songs
- `GET /api/users/playlists` - Get user playlists
- `POST /api/users/playlists` - Create playlist

## 🎵 Sample Music Data

The app comes with curated sample tracks:

### English Hits
- Blinding Lights - The Weeknd
- Shape of You - Ed Sheeran
- Watermelon Sugar - Harry Styles
- Levitating - Dua Lipa
- Good 4 U - Olivia Rodrigo

### Punjabi Vibes
- 295 - Sidhu Moose Wala
- So High - Sidhu Moose Wala
- We Rollin - Shubh
- Softly - Karan Aujla
- Cheques - Shubh

### Bollywood Classics
- Tum Hi Ho - Arijit Singh
- Raabta - Arijit Singh
- Lut Gaye - Jubin Nautiyal
- Humnava Mere - Jubin Nautiyal

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS configuration
- Environment variable protection

## 📱 Mobile Features

- Touch-friendly controls
- Swipe gestures
- Responsive grid layouts
- Mobile-optimized player
- Collapsible navigation

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy build folder
```

### Backend (Heroku/Railway)
```bash
cd server
# Set environment variables
# Deploy to your preferred platform
```

### Database (MongoDB Atlas)
- Create MongoDB Atlas cluster
- Update MONGODB_URI in environment variables
- Run seed script on production database

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Spotify for design inspiration
- Artists whose music is featured in the demo
- Open source community for amazing tools

## 📞 Support

If you have any questions or need help:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---

**Note**: This is a demo application for educational purposes. All sample music links are placeholder URLs. In a production environment, you would need proper licensing for music content.

🎵 **Enjoy your music!** 🎵