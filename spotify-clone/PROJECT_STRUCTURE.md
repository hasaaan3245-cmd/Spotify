# 📁 Project Structure

## Complete Spotify Clone File Organization

```
spotify-clone/
├── 📄 README.md                    # Main documentation
├── 📄 SETUP.md                     # Setup instructions
├── 📄 PROJECT_STRUCTURE.md         # This file
├── 📄 package.json                 # Root package.json
├── 📄 test-setup.js                # Setup verification script
│
├── 📁 client/                      # React Frontend
│   ├── 📄 package.json             # Frontend dependencies
│   ├── 📄 .env                     # Frontend environment variables
│   ├── 📄 tailwind.config.js       # Tailwind CSS configuration
│   ├── 📄 postcss.config.js        # PostCSS configuration
│   ├── 📄 tsconfig.json            # TypeScript configuration
│   │
│   ├── 📁 public/                  # Static assets
│   │   ├── index.html
│   │   └── favicon.ico
│   │
│   └── 📁 src/                     # Source code
│       ├── 📄 index.tsx            # App entry point
│       ├── 📄 App.tsx              # Main App component
│       ├── 📄 index.css            # Global styles
│       │
│       ├── 📁 components/          # React components
│       │   ├── 📁 auth/            # Authentication components
│       │   │   ├── LoginForm.tsx   # Login form
│       │   │   └── RegisterForm.tsx # Registration form
│       │   │
│       │   ├── 📁 layout/          # Layout components
│       │   │   ├── Layout.tsx      # Main layout wrapper
│       │   │   ├── Sidebar.tsx     # Navigation sidebar
│       │   │   └── TopBar.tsx      # Top navigation bar
│       │   │
│       │   ├── 📁 pages/           # Main page components
│       │   │   ├── Home.tsx        # Homepage
│       │   │   └── Search.tsx      # Search page
│       │   │
│       │   ├── 📁 player/          # Music player components
│       │   │   └── PlayerBar.tsx   # Bottom player bar
│       │   │
│       │   └── 📁 ui/              # Reusable UI components
│       │       ├── SongCard.tsx    # Song list item
│       │       ├── SongGridCard.tsx # Song grid card
│       │       ├── GenreCard.tsx   # Genre category card
│       │       └── LoadingSpinner.tsx # Loading component
│       │
│       ├── 📁 contexts/            # React Context providers
│       │   ├── AuthContext.tsx     # Authentication state
│       │   └── PlayerContext.tsx   # Music player state
│       │
│       ├── 📁 services/            # API services
│       │   └── api.ts              # API client and endpoints
│       │
│       ├── 📁 types/               # TypeScript type definitions
│       │   └── index.ts            # All type definitions
│       │
│       └── 📁 utils/               # Utility functions
│           └── debounce.ts         # Debounce utility
│
└── 📁 server/                      # Node.js Backend
    ├── 📄 package.json             # Backend dependencies
    ├── 📄 .env                     # Backend environment variables
    ├── 📄 server.js                # Express server entry point
    ├── 📄 seedData.js              # Database seeding script
    │
    ├── 📁 models/                  # Database models
    │   ├── User.js                 # User schema
    │   └── Song.js                 # Song schema
    │
    ├── 📁 routes/                  # API route handlers
    │   ├── auth.js                 # Authentication routes
    │   ├── songs.js                # Song-related routes
    │   └── users.js                # User-related routes
    │
    ├── 📁 middleware/              # Custom middleware
    │   └── auth.js                 # JWT authentication middleware
    │
    ├── 📁 controllers/             # Route controllers (empty - logic in routes)
    │
    └── 📁 public/                  # Static file serving
        └── 📁 uploads/             # File upload directory
```

## 🎯 Key Features by File

### Frontend Components

#### 🔐 Authentication (`/client/src/components/auth/`)
- **LoginForm.tsx** - User login with email/password
- **RegisterForm.tsx** - User registration with validation

#### 🎨 Layout (`/client/src/components/layout/`)
- **Layout.tsx** - Main app layout wrapper
- **Sidebar.tsx** - Collapsible navigation sidebar
- **TopBar.tsx** - Top navigation with user menu

#### 📱 Pages (`/client/src/components/pages/`)
- **Home.tsx** - Main dashboard with trending music
- **Search.tsx** - Music search with filters

#### 🎵 Player (`/client/src/components/player/`)
- **PlayerBar.tsx** - Bottom music player controls

#### 🧩 UI Components (`/client/src/components/ui/`)
- **SongCard.tsx** - List view song item
- **SongGridCard.tsx** - Grid view song card
- **GenreCard.tsx** - Music genre category
- **LoadingSpinner.tsx** - Loading states

### Backend Structure

#### 📊 Models (`/server/models/`)
- **User.js** - User schema with authentication
- **Song.js** - Song metadata and relationships

#### 🛣️ Routes (`/server/routes/`)
- **auth.js** - Login, register, profile management
- **songs.js** - Music browsing, search, playback
- **users.js** - User library, playlists, downloads

#### 🔒 Middleware (`/server/middleware/`)
- **auth.js** - JWT token verification

### State Management

#### ⚛️ Contexts (`/client/src/contexts/`)
- **AuthContext.tsx** - User authentication state
- **PlayerContext.tsx** - Music player state and controls

### Configuration Files

#### 🎨 Styling
- **tailwind.config.js** - Tailwind CSS customization
- **postcss.config.js** - PostCSS processing
- **index.css** - Global styles and custom CSS

#### 🔧 Environment
- **client/.env** - Frontend environment variables
- **server/.env** - Backend environment variables

#### 📦 Dependencies
- **package.json** (root) - Project scripts and dev dependencies
- **client/package.json** - Frontend dependencies
- **server/package.json** - Backend dependencies

## 🚀 Quick Navigation

### To modify UI/styling:
- Colors: `client/tailwind.config.js`
- Global styles: `client/src/index.css`
- Components: `client/src/components/`

### To modify API:
- Routes: `server/routes/`
- Database: `server/models/`
- Authentication: `server/middleware/auth.js`

### To modify functionality:
- Player logic: `client/src/contexts/PlayerContext.tsx`
- Auth logic: `client/src/contexts/AuthContext.tsx`
- API calls: `client/src/services/api.ts`

### To add new features:
1. Backend: Add routes in `server/routes/`
2. Frontend: Add components in `client/src/components/`
3. State: Update contexts in `client/src/contexts/`
4. Types: Update `client/src/types/index.ts`

## 📝 Development Workflow

1. **Backend changes**: Modify files in `server/` → Server auto-restarts
2. **Frontend changes**: Modify files in `client/src/` → Browser auto-reloads
3. **Database changes**: Update models in `server/models/`
4. **New dependencies**: Add to respective `package.json` files

This structure follows React and Node.js best practices with clear separation of concerns and modular organization! 🎵