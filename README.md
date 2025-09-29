# GameDevHub - Gaming Development Marketplace

A comprehensive marketplace platform connecting gaming developers with clients, specifically designed for FiveM, Minecraft, Unity, and other gaming development communities.

## 🎮 Features

### Core Functionality

- **User Authentication**: Email/password + OAuth (Google, Discord)
- **Role-based System**: Clients and Developers with different capabilities
- **Job Posting & Management**: Create, browse, and manage development jobs
- **Real-time Messaging**: Chat system with file sharing capabilities
- **Escrow Payments**: Secure payment system with dispute resolution
- **Ratings & Reviews**: Comprehensive feedback system
- **Portfolio Management**: Showcase developer work and skills

### User Roles

#### Clients

- Post jobs with detailed requirements
- Browse and hire developers
- Manage project communications
- Release payments through escrow
- Leave reviews and ratings

#### Developers

- Browse available jobs
- Submit proposals with pricing and timeline
- Showcase portfolio and skills
- Manage client communications
- Receive secure payments

### Technical Features

- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS v4
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with multiple providers
- **Real-time**: Socket.io for messaging
- **Payments**: Stripe integration for escrow
- **File Upload**: Support for project files and portfolio images
- **Responsive Design**: Mobile-first gaming aesthetic

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account (for payments)
- Google OAuth credentials
- Discord OAuth credentials

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd web-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Fill in the following variables:

   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/gaming_marketplace"

   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"

   # OAuth Providers
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   DISCORD_CLIENT_ID="your-discord-client-id"
   DISCORD_CLIENT_SECRET="your-discord-client-secret"

   # Stripe
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

4. **Set up the database**

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Run the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── jobs/          # Job management
│   │   ├── proposals/     # Proposal handling
│   │   ├── messages/      # Messaging system
│   │   └── payments/      # Payment processing
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── profile/           # User profiles
│   ├── jobs/              # Job listings and details
│   └── admin/             # Admin dashboard
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   └── forms/            # Form components
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── hooks/                # Custom React hooks
```

## 🛠️ API Endpoints

### Authentication

- `POST /api/auth/signup` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth.js handlers

### Jobs

- `GET /api/jobs` - List all jobs
- `POST /api/jobs` - Create new job
- `GET /api/jobs/[id]` - Get job details
- `PUT /api/jobs/[id]` - Update job
- `DELETE /api/jobs/[id]` - Delete job

### Proposals

- `GET /api/proposals` - List proposals
- `POST /api/proposals` - Submit proposal
- `PUT /api/proposals/[id]` - Update proposal status

### Messaging

- `GET /api/messages/[jobId]` - Get messages for job
- `POST /api/messages` - Send message

### Payments

- `POST /api/payments/create-intent` - Create payment intent
- `POST /api/payments/webhook` - Stripe webhook handler

## 🎨 Design System

The platform uses a gaming-inspired design with:

- **Color Scheme**: Purple/pink gradients with dark slate backgrounds
- **Typography**: Geist Sans for modern readability
- **Components**: Custom UI components with gaming aesthetics
- **Icons**: Lucide React icons for consistency
- **Responsive**: Mobile-first design approach

## 🔐 Security Features

- **Authentication**: Secure JWT-based sessions
- **Authorization**: Role-based access control
- **Input Validation**: Zod schemas for API validation
- **SQL Injection Protection**: Prisma ORM with parameterized queries
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: NextAuth.js CSRF tokens

## 💳 Payment System

The platform implements a secure escrow system:

1. Client deposits funds when hiring a developer
2. Funds are held in escrow until job completion
3. Client can release funds or request refunds
4. Dispute resolution system for conflicts
5. Platform fee (10-20%) automatically deducted

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform supporting Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, email support@gamedevhub.com or join our Discord community.

## 🔮 Roadmap

- [ ] Advanced search and filtering
- [ ] Mobile app (React Native)
- [ ] Video chat integration
- [ ] Advanced analytics dashboard
- [ ] Automated testing suite
- [ ] Multi-language support
- [ ] API documentation with Swagger
- [ ] Integration with popular gaming platforms

---

Built with ❤️ for the gaming development community.
