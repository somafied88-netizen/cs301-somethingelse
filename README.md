# CS301 Project - Hybrid Architecture Implementation

## Overview

This is the complete CS301 project implementation based on the GLM Decision Methodology analysis. The project implements a **Hybrid Architecture** with a balanced technology stack optimized for academic requirements and learning objectives.

## Architecture

### Hybrid Architecture Pattern
- **Modular Monolith**: Core application with well-defined modules
- **Selective Microservices**: Future-ready for microservice migration
- **Technology Stack**: Balanced approach combining proven and modern technologies

### Technology Stack

#### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis for session management
- **Authentication**: JWT-based auth with bcrypt

#### Frontend  
- **Framework**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI)
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **HTTP Client**: Axios with React Query

#### Development Tools
- **Containerization**: Docker & Docker Compose
- **Code Quality**: ESLint, Prettier, TypeScript
- **Testing**: Jest for backend, React Testing Library for frontend
- **Version Control**: Git with conventional commits

## Project Structure

```
CS301-App/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
├── database/               # Database configuration
│   ├── schema.prisma       # Prisma schema
│   └── seed.ts             # Database seed data
├── docs/                   # Project documentation
├── scripts/                # Build and deployment scripts
├── docker-compose.yml       # Multi-container setup
├── .env.example           # Environment variables template
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git

### Installation

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd CS301-App
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start with Docker**
   ```bash
   docker-compose up -d
   ```

4. **Access Applications**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Database Studio: `docker-compose exec backend npm run db:studio`

### Local Development

1. **Install Dependencies**
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend
   cd frontend && npm install
   ```

2. **Database Setup**
   ```bash
   # Start PostgreSQL
   docker-compose up -d postgres
   
   # Run migrations
   cd backend && npm run db:migrate
   
   # Seed database
   npm run db:seed
   ```

3. **Start Development Servers**
   ```bash
   # Backend (terminal 1)
   cd backend && npm run dev
   
   # Frontend (terminal 2)
   cd frontend && npm start
   ```

## Default Users

### Admin User
- **Email**: admin@cs301.com
- **Password**: admin123
- **Role**: Administrator

### Test User
- **Email**: test@cs301.com
- **Password**: test123
- **Role**: User

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh JWT token

### User Management
- `GET /api/users` - Get all users (protected)
- `GET /api/users/:id` - Get user by ID (protected)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Data Management
- `POST /api/data` - Create data item (protected)
- `GET /api/data` - Get all data (protected)
- `GET /api/data/:id` - Get data by ID (protected)
- `PUT /api/data/:id` - Update data (protected)
- `DELETE /api/data/:id` - Delete data (protected)

### Health Check
- `GET /health` - Application health status

## Database Schema

### Core Tables
- **users** - User accounts and authentication
- **user_profiles** - Extended user information
- **sessions** - JWT session management
- **data_items** - Business data storage

### Key Features
- **Role-based Access Control** (USER, ADMIN, MODERATOR)
- **JWT Authentication** with refresh tokens
- **Data Status Management** (DRAFT, PUBLISHED, ARCHIVED)
- **Priority Levels** (LOW, MEDIUM, HIGH, URGENT)
- **Tagging System** for data categorization

## Development Workflow

### Git Workflow
```bash
# Feature development
git checkout -b feature/new-feature
git add .
git commit -m "feat: add new feature implementation"
git push origin feature/new-feature

# Create Pull Request for review
```

### Code Quality
```bash
# Linting
npm run lint

# Formatting
npm run format

# Type checking
npm run type-check

# Testing
npm run test
```

### Database Management
```bash
# Create migration
npx prisma migrate dev --name migration_name

# Generate Prisma client
npx prisma generate

# Reset database (development only)
npx prisma migrate reset
```

## Testing

### Backend Testing
```bash
cd backend
npm run test              # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage    # With coverage
```

### Frontend Testing
```bash
cd frontend
npm test                  # Run tests
npm run test:coverage      # With coverage
```

## Deployment

### Production Build
```bash
# Build frontend
cd frontend && npm run build

# Build backend
cd backend && npm run build
```

### Docker Deployment
```bash
# Production containers
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose logs -f
```

## Security Features

- **Password Hashing** with bcrypt
- **JWT Authentication** with expiration
- **Rate Limiting** for API endpoints
- **CORS Configuration** for cross-origin requests
- **Input Validation** with express-validator
- **SQL Injection Prevention** with Prisma ORM
- **XSS Protection** with helmet middleware

## Performance Features

- **Redis Caching** for session management
- **Database Indexing** for query optimization
- **Compression** middleware for response size
- **Connection Pooling** for database efficiency

## Monitoring & Logging

- **Structured Logging** with Winston
- **Error Tracking** with comprehensive error handling
- **Health Checks** for service monitoring
- **Performance Metrics** for optimization

## Learning Objectives

This project demonstrates mastery of:

### Technical Skills
- ✅ Full-stack web application development
- ✅ Database design and management
- ✅ API design and implementation
- ✅ Authentication and security
- ✅ Testing and quality assurance

### Software Engineering Practices
- ✅ Version control and collaboration
- ✅ Code review and quality standards
- ✅ Documentation and communication
- ✅ Project planning and management
- ✅ Deployment and operations

### Architecture Understanding
- ✅ System design principles
- ✅ Scalability considerations
- ✅ Performance optimization
- ✅ Security best practices
- ✅ Modern development workflows

## Troubleshooting

### Common Issues

**Port Conflicts**
```bash
# Check what's using port 3001
lsof -i :3001
# Kill process
kill -9 <PID>
```

**Database Connection Issues**
```bash
# Check PostgreSQL status
docker ps | grep postgres
# View logs
docker logs cs301-postgres
```

**Dependency Issues**
```bash
# Clear npm cache
npm cache clean --force
# Remove node_modules
rm -rf node_modules package-lock.json
# Reinstall
npm install
```

## Support

- **Documentation**: Check `/docs` folder for detailed guides
- **Issues**: Create GitHub issues for bugs and feature requests
- **Discussions**: Use GitHub Discussions for questions

---

*This CS301 project implements the GLM Decision Methodology recommendation for a Hybrid Architecture approach, providing a comprehensive learning platform that balances educational objectives with practical implementation requirements.*
