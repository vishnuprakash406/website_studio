# Backend Setup & Integration Guide

## 📋 Overview

The backend includes:
- ✅ Express.js REST API server
- ✅ PostgreSQL database connection with connection pooling
- ✅ JWT user authentication (Login/Register)
- ✅ Form data persistence with JSON support
- ✅ File upload functionality (10MB max)
- ✅ Comments and collaboration features
- ✅ Form progress tracking and status management
- ✅ CORS enabled for frontend communication

## 🗄️ Database Setup

### Option 1: Using Homebrew (macOS)

```bash
# Install PostgreSQL
brew install postgresql@15

# Start PostgreSQL service
brew services start postgresql@15

# Create database and user
createdb -U postgres -E UTF8 website_studio
psql -U postgres -d website_studio -c "CREATE USER website_studio WITH PASSWORD 'secure_password_123';"
psql -U postgres -d website_studio -c "GRANT ALL PRIVILEGES ON DATABASE website_studio TO website_studio;"

# Verify connection
psql -U website_studio -d website_studio -h localhost
```

### Option 2: Using Docker (Recommended)

```bash
# Create docker-compose-postgres.yml
cat > docker-compose-postgres.yml << 'EOF'
version: '3.8'
services:
  postgres:
    image: postgres:15-alpine
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: website_studio
      POSTGRES_USER: website_studio
      POSTGRES_PASSWORD: secure_password_123
    volumes:
      - postgres_data:/var/lib/postgresql/data
volumes:
  postgres_data:
EOF

# Start PostgreSQL
docker-compose -f docker-compose-postgres.yml up -d

# Stop PostgreSQL
docker-compose -f docker-compose-postgres.yml down
```

### Option 3: Download PostgreSQL Installer

Download from: https://www.postgresql.org/download/

Windows/macOS/Linux installers available.

## ⚙️ Backend Installation & Configuration

### 1. Install Dependencies

```bash
cd packages/backend
npm install
```

### 2. Configure Environment Variables

The `.env` file is already configured with PostgreSQL defaults:
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=website_studio
DB_PASSWORD=secure_password_123
DB_NAME=website_studio
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
JWT_EXPIRATION=7d
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
CORS_ORIGIN=http://localhost:5174,http://localhost:5173,http://localhost:3000
```

⚠️ **IMPORTANT**: Change `JWT_SECRET` in production!

### 3. Initialize Database Tables

```bash
npm run db:init
```

This creates:
- `users` - User accounts
- `requirements_forms` - Form headers
- `form_sections` - Section completion tracking
- `file_uploads` - Uploaded files
- `form_comments` - Collaboration comments
- `form_revisions` - Version history

## 🚀 Running the Backend

### Development Mode (with hot reload)

```bash
npm run dev
```

Output:
```
╔════════════════════════════════════════════════════╗
║  🚀 Website Studio Backend Server Started          ║
║  📍 Server: http://localhost:3000                  ║
║  📚 API: http://localhost:3000/api                 ║
║  🔄 Environment: development                       ║
╚════════════════════════════════════════════════════╝
```

### Production Build

```bash
npm run build
npm start
```

## 📡 API Endpoints

### Authentication

```
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "company": "Acme Corp"
}

POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Forms

```
POST /api/requirements/forms
{
  "title": "My Website Project",
  "description": "E-commerce platform"
}

GET /api/requirements/forms
GET /api/requirements/forms/:formId

PATCH /api/requirements/forms/:formId
{
  "businessInfo": { "businessName": "Tech Corp", ... },
  "marketAnalysis": { ... },
  "projectInfo": { ... },
  "features": [...],
  "techPreferences": { ... },
  "design": { ... },
  "contentAndSEO": { ... },
  "budget": { ... },
  "complianceAndSecurity": { ... }
}

PATCH /api/requirements/forms/:formId/status
{
  "status": "submitted"
}

PATCH /api/requirements/forms/:formId/section/:sectionName
{
  "completionPercentage": 100
}

DELETE /api/requirements/forms/:formId
```

### File Uploads

```
POST /api/requirements/forms/:formId/files (multipart/form-data)
- file: [binary file data]

GET /api/requirements/forms/:formId/files

DELETE /api/requirements/forms/:formId/files/:fileId
```

### Comments

```
POST /api/requirements/forms/:formId/comments
{
  "comment": "Please clarify requirements..."
}

GET /api/requirements/forms/:formId/comments
```

## 🔐 Authentication

### Development Mode

For development, use the `x-user-id` header:

```bash
curl -H "x-user-id: user-123" http://localhost:3000/api/requirements/forms
```

### Production Mode

1. Register a user:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "secure_password",
    "firstName": "John"
  }'
```

2. Use returned JWT token:
```bash
curl -H "Authorization: Bearer TOKEN" http://localhost:3000/api/requirements/forms
```

## 📦 Frontend Integration

Update `packages/frontend/src/utils/api.ts`:

```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// Add JWT token to requests
const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...(token && { 'x-user-id': localStorage.getItem('userId') }),
  };
};
```

## 📝 Database Schema

### Users Table
```
id (UUID) - Primary Key
email (VARCHAR) - Unique
password (VARCHAR) - Hashed
firstName, lastName, company (VARCHAR)
createdAt, updatedAt (TIMESTAMP)
```

### Requirements Forms Table
```
id (UUID) - Primary Key
userId (UUID) - Foreign Key
title (VARCHAR)
description (TEXT)
status (ENUM: draft, submitted, in-review, approved, rejected)
completionPercentage (INT: 0-100)
formData (JSON) - All form section data
createdAt, updatedAt, submittedAt (TIMESTAMP)
```

### Form Sections Table
```
id (UUID) - Primary Key
formId (UUID) - Foreign Key
sectionName (VARCHAR)
isComplete (BOOLEAN)
completionPercentage (INT: 0-100)
lastModified (TIMESTAMP)
```

### File Uploads Table
```
id (UUID) - Primary Key
formId (UUID) - Foreign Key
fileName (VARCHAR)
fileSize (INT)
fileType (VARCHAR)
filePath (VARCHAR)
uploadedBy (UUID) - Foreign Key
uploadedAt (TIMESTAMP)
```

## 🧪 Testing with cURL

### 1. Create User Account

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "firstName": "Test",
    "company": "Test Co"
  }'
```

Response:
```json
{
  "message": "User registered successfully",
  "userId": "...",
  "email": "test@example.com",
  "token": "eyJ..."
}
```

### 2. Create Form

```bash
TOKEN="eyJ..." # From registration response
curl -X POST http://localhost:3000/api/requirements/forms \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "E-Commerce Website",
    "description": "Modern e-commerce platform"
  }'
```

### 3. Update Form Data

```bash
curl -X PATCH http://localhost:3000/api/requirements/forms/FORM_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "businessInfo": {
      "businessName": "Tech Store Inc",
      "industry": "Retail",
      "businessDescription": "Online electronics retailer",
      "businessEmail": "info@techstore.com"
    }
  }'
```

### 4. Upload File

```bash
curl -X POST http://localhost:3000/api/requirements/forms/FORM_ID/files \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@/path/to/file.pdf"
```

## 🛠️ Troubleshooting

### Database Connection Failed

```
❌ Database connection failed: Connection refused
```

**Solution**: 
- Verify PostgreSQL is running: `brew services list | grep postgresql`
- Check credentials in `.env`
- Verify database exists: `psql -U website_studio -d website_studio -h localhost`
- Verify port 5432 is listening: `lsof -i :5432`

If using Docker:
```bash
docker-compose -f docker-compose-postgres.yml ps
docker-compose -f docker-compose-postgres.yml logs postgres
```

### Port Already in Use

```
Error: listen EADDRINUSE :::3000
```

**Solution**:
```bash
# Find and kill process using port 3000
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### File Upload Failing

- Check file size < 10MB
- Check allowed extensions in `.env`
- Verify `./uploads` directory exists

## 🔒 Security Notes

### For Production:

1. **Change JWT_SECRET** to a secure random value
2. **Set strong passwords** for database user
3. **Enable HTTPS** on production
4. **Configure CORS properly** - whitelist only your frontend domain
5. **Use environment variables** for sensitive data (never commit `.env`)
6. **Implement rate limiting** for authentication endpoints
7. **Add request validation** for all endpoints
8. **Enable database backups**

### Example Production .env:

```
NODE_ENV=production
DB_HOST=your-db-server.com
DB_USER=prod_user
DB_PASSWORD=very_secure_password_here
JWT_SECRET=use_a_long_random_secret_key_here
JWT_EXPIRATION=7d
CORS_ORIGIN=https://yourdomain.com
```

## 📚 Next Steps

1. ✅ Install and start MySQL
2. ✅ Run `npm install` in packages/backend
3. ✅ Run `npm run db:init` to create tables
4. ✅ Run `npm run dev` to start backend
5. ✅ Test endpoints with provided cURL examples
6. ✅ Update frontend API client with JWT token handling
7. ✅ Run both frontend and backend together

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review API endpoint documentation
- Check backend server logs for error messages
- Verify database connection: `mysql -u website_studio -p website_studio -e "SELECT 1"`
