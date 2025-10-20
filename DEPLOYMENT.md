# Deployment README

## Environment Setup

### Development
```bash
cp .env.example .env
# Edit .env with your local database credentials
npm install
npm run dev
```

### Production
```bash
cp .env.production.example .env
# Edit .env with your production database credentials
npm install
npm run build
npm start
```

## Required Environment Variables

### Development (.env)
- `NODE_ENV=development`
- `DATABASE_URL` - Your local/hosted database URL
- `JWT_SECRET` - JWT secret key
- `PORT` - Server port (default: 5000)
- `FRONTEND_URL` - Frontend URL for CORS

### Production (.env)
- `NODE_ENV=production`
- `DATABASE_URL` - Production database URL
- `JWT_SECRET` - Secure JWT secret (different from dev)
- `PORT` - Server port
- `FRONTEND_URL` - Production frontend domain

## Database Setup
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

## Hosting Platforms
- **Heroku**: Ready for deployment
- **Railway**: Ready for deployment  
- **Vercel**: Ready for deployment
- **DigitalOcean**: Ready for deployment