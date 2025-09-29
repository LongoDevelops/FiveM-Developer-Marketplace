# GameDevHub Setup Guide - MongoDB Edition

## Quick Setup Instructions

### 1. Create Environment File

Create a `.env` file in the `web-app` directory with the following content:

```env
# Database - MongoDB (Recommended)
DATABASE_URL="mongodb://localhost:27017/gaming_marketplace"

# For MongoDB Atlas (Cloud):
# DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/gaming_marketplace?retryWrites=true&w=majority"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-this-in-production"

# OAuth Providers (Optional - leave empty for now)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
DISCORD_CLIENT_ID=""
DISCORD_CLIENT_SECRET=""

# Stripe (Optional - for payments)
STRIPE_PUBLISHABLE_KEY=""
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""

# File Upload (Optional)
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""

# Redis (Optional - for real-time features)
REDIS_URL=""
```

### 2. Set Up MongoDB Database

**Option A: Local MongoDB (Recommended for development)**

1. Install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
3. Run: `npx prisma db push`

**Option B: MongoDB Atlas (Cloud - Free tier available)**

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (choose the FREE tier)
3. Create a database user with read/write permissions
4. Get your connection string from "Connect" → "Connect your application"
5. Update DATABASE_URL in .env with your connection string
6. Run: `npx prisma db push`

### 3. Start the Application

```bash
cd web-app
npm run dev
```

### 4. Access the Application

Open http://localhost:3000 in your browser

## Features Available

✅ **Landing Page** - Beautiful gaming-themed homepage
✅ **User Registration** - Create accounts with email/password
✅ **User Profiles** - Manage your profile and portfolio
✅ **Job Posting** - Post and browse gaming development jobs
✅ **Dashboard** - Personalized user dashboard
✅ **Responsive Design** - Works on all devices

## MongoDB Benefits for This Project

- **Flexible Schema**: Perfect for gaming portfolios with varying project types
- **Array Support**: Native support for skills, tags, and specializations
- **Scalability**: Easy to scale as your marketplace grows
- **JSON-like Documents**: Natural fit for gaming project data
- **Cloud Options**: MongoDB Atlas provides managed hosting

## Optional: OAuth Setup

To enable Google/Discord login:

1. **Google OAuth:**

   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add `http://localhost:3000/api/auth/callback/google` as redirect URI
   - Copy Client ID and Secret to .env

2. **Discord OAuth:**
   - Go to [Discord Developer Portal](https://discord.com/developers/applications)
   - Create a new application
   - Go to OAuth2 section
   - Add `http://localhost:3000/api/auth/callback/discord` as redirect URI
   - Copy Client ID and Secret to .env

## Troubleshooting

### Database Connection Issues

- Make sure MongoDB is running (check `mongosh` command)
- Verify your DATABASE_URL is correct
- For Atlas: ensure your IP is whitelisted and user has proper permissions

### Prisma Issues

- Run `npx prisma generate` if you see Prisma client errors
- Run `npx prisma db push` to sync schema changes
- Check `.env` file is in the correct location

### OAuth Errors

- Check that your OAuth credentials are correct
- Verify redirect URIs match exactly
- Make sure the OAuth providers are enabled

### Build Issues

- Run `npm install` to ensure all dependencies are installed
- Clear Next.js cache: `rm -rf .next` (or delete `.next` folder)

## Next Steps

Once basic setup is working, you can:

1. Add real payment processing with Stripe
2. Set up file uploads for portfolios
3. Add real-time messaging with Socket.io
4. Deploy to production with MongoDB Atlas

## MongoDB Atlas Free Tier Limits

- 512MB storage
- Shared clusters
- No backup (paid plans include backup)
- Perfect for development and small projects

Happy coding! 🎮
