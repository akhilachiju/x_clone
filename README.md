# X Clone (Twitter Clone)

A full-stack social media application built with Next.js, featuring real-time posts, user profiles, notifications, and S3-integrated media uploads.

## Features

- User authentication with NextAuth
- Create, view, and interact with posts/tweets
- User profiles with follower functionality
- Real-time notifications
- Premium features
- Media uploads with AWS S3 integration
- Docker support with LocalStack for local development
- MongoDB database with Prisma ORM

## Tech Stack

- **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Prisma
- **Authentication:** NextAuth.js
- **Storage:** AWS S3 (LocalStack for local development)
- **Containerization:** Docker & Docker Compose

## Getting Started

### Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- MongoDB instance (or use Docker)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/akhilachiju/x_clone.git
cd x_clone
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
- Database URL
- NextAuth secret and URL
- AWS S3 credentials (or LocalStack for local dev)

4. Run database migrations:
```bash
npx prisma generate
npx prisma db push
```

### Running Locally

**With Docker (recommended):**
```bash
docker-compose up
```

**Without Docker:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/              # Next.js app directory
│   ├── api/          # API routes
│   └── compose/      # Compose/create post pages
├── components/       # React components
│   ├── feed/         # Feed and post components
│   ├── model/        # Modal components
│   ├── profile/      # Profile components
│   └── ui/           # Reusable UI components
├── lib/              # Utility functions
│   ├── s3.ts         # S3 client configuration
│   └── imageUtils.ts # Image processing utilities
├── prisma/           # Database schema
└── docker-compose.yml # Docker configuration
```

## Environment Variables

See `.env.example` for required environment variables:
- `DATABASE_URL` - MongoDB connection string
- `NEXTAUTH_SECRET` - NextAuth secret key
- `NEXTAUTH_URL` - Application URL
- `AWS_*` - AWS S3 credentials and configuration

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Tags

`nextjs` `typescript` `react` `twitter-clone` `social-media` `aws-s3` `localstack` `docker` `mongodb` `prisma` `authentication` `full-stack`
