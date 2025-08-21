# 🚀 Setup Instructions

Follow these steps to get your Spotify Clone up and running!

## Prerequisites

Before you begin, make sure you have:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - [MongoDB Community Server](https://www.mongodb.com/try/download/community) (local installation)
  - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud database - recommended)
- **Git** - [Download here](https://git-scm.com/)

## Step-by-Step Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repository-url>
cd spotify-clone

# Install all dependencies (root, client, and server)
npm run install-all
```

### 2. Database Setup

#### Option A: MongoDB Atlas (Recommended - Free Cloud Database)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (choose the free tier)
4. Create a database user:
   - Go to Database Access
   - Add New Database User
   - Choose Username/Password authentication
   - Save username and password
5. Get your connection string:
   - Go to Clusters → Connect
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

#### Option B: Local MongoDB

```bash
# Install MongoDB Community Server from https://www.mongodb.com/try/download/community

# Start MongoDB (varies by OS)
# Windows: Run as service or use MongoDB Compass
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# MongoDB should now be running on mongodb://localhost:27017
```

### 3. Environment Configuration

#### Server Environment
Create `/server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/spotify-clone
# OR for Atlas: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/spotify-clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-please-make-it-long-and-random
NODE_ENV=development
```

#### Client Environment
Create `/client/.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
GENERATE_SOURCEMAP=false
```

### 4. Database Seeding

```bash
# Navigate to server directory
cd server

# Run the seed script to populate with sample songs
node seedData.js
```

You should see output like:
```
Connected to MongoDB
Cleared existing songs
Inserted 15 sample songs
Database seeded successfully!
```

### 5. Start the Application

#### Option A: Run Both (Recommended)
```bash
# From the root directory
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend app on http://localhost:3000

#### Option B: Run Separately
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run client
```

### 6. Access the Application

Open your browser and go to: **http://localhost:3000**

You should see the Spotify Clone homepage!

## 🎵 Test the Application

### Without Account:
1. Browse trending songs
2. Search for music
3. Click on songs to play them
4. Explore different genres

### With Account:
1. Click "Sign up" to create an account
2. Login with your credentials
3. Like songs (heart icon)
4. Download songs for offline listening
5. Create playlists
6. Access your library

## 🛠 Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Automatically reloads on file changes
- Backend: Uses nodemon for automatic restarts

### Database Management
- View your data using [MongoDB Compass](https://www.mongodb.com/products/compass)
- For Atlas: Use the built-in Data Explorer

### API Testing
Test API endpoints using:
- [Postman](https://www.postman.com/)
- [Thunder Client](https://www.thunderclient.com/) (VS Code extension)
- Browser for GET requests

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 5000
npx kill-port 5000
```

#### MongoDB Connection Issues
- Check if MongoDB is running
- Verify connection string in `.env`
- For Atlas: Check network access settings (allow your IP)

#### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules server/node_modules
npm run install-all
```

#### CORS Issues
- Make sure both frontend and backend are running
- Check that API_URL in client/.env matches your backend URL

### Environment Variables Not Loading
- Restart the development servers after changing .env files
- Make sure .env files are in the correct directories
- Don't commit .env files to version control

## 📱 Mobile Testing

Test the responsive design:
```bash
# Get your local IP address
# Windows: ipconfig
# macOS/Linux: ifconfig

# Access from mobile device
http://YOUR_LOCAL_IP:3000
```

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy the 'build' folder
```

### Backend (Railway/Heroku)
```bash
cd server
# Set production environment variables
# Deploy server folder
```

### Environment Variables for Production
Update these for production:
- Use strong JWT_SECRET
- Use production MongoDB URI
- Set NODE_ENV=production
- Update CORS origins

## 📞 Need Help?

If you encounter issues:

1. **Check the console** for error messages
2. **Verify all environment variables** are set correctly
3. **Ensure MongoDB is running** and accessible
4. **Check network connectivity** for Atlas
5. **Review the logs** in terminal for detailed errors

### Common Solutions
- Restart the development servers
- Clear browser cache
- Check firewall settings
- Verify all dependencies are installed

## 🎉 You're Ready!

Once everything is running, you should have:
- ✅ Backend API responding on port 5000
- ✅ Frontend app running on port 3000  
- ✅ Database connected with sample songs
- ✅ Full Spotify-like experience

Enjoy your music streaming app! 🎵