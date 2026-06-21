# 🚀 Complete Startup Guide

## Quick Start (All Components)

### Step 1: Start MySQL Database

**Option A: Using Homebrew**
```bash
brew services start mysql
```

**Option B: Using Docker**
```bash
docker-compose -f docker-compose-mysql.yml up -d
```

### Step 2: Initialize Backend Database

```bash
cd packages/backend
npm install
npm run db:init
```

Expected output:
```
✓ Users table created
✓ Requirements forms table created
✓ Form sections table created
✓ File uploads table created
✓ Form comments table created
✓ Form revisions table created
✅ Database initialization completed successfully!
```

### Step 3: Start Backend Server

```bash
cd packages/backend
npm run dev
```

Expected output:
```
╔════════════════════════════════════════════════════╗
║  🚀 Website Studio Backend Server Started          ║
║  📍 Server: http://localhost:3000                  ║
║  📚 API: http://localhost:3000/api                 ║
║  🔄 Environment: development                       ║
╚════════════════════════════════════════════════════╝
```

### Step 4: Start Frontend Server

In a new terminal:

```bash
cd packages/frontend
npm run dev
```

Expected output:
```
VITE v5.4.21  ready in 176 ms

  ➜  Local:   http://localhost:5174/
  ➜  press h + enter to show help
```

### Step 5: Open Application

Visit: **http://localhost:5174/**

You should see:
- Landing page with features
- Dashboard with form management
- Form builder with 9 sections

## ✅ Verification Checklist

- [ ] MySQL running on localhost:3306
- [ ] Database `website_studio` created
- [ ] Backend running on http://localhost:3000
- [ ] API health check: http://localhost:3000/api/health
- [ ] Frontend running on http://localhost:5174
- [ ] No 500 CSS errors in browser console
- [ ] Form displays all 9 sections

## 🧪 Quick API Test

In a new terminal:

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@example.com",
    "password": "demo123",
    "firstName": "Demo"
  }'

# Save the returned token and userId
# TOKEN="eyJ..."
# USER_ID="..."

# Create a form
curl -X POST http://localhost:3000/api/requirements/forms \
  -H "Content-Type: application/json" \
  -H "x-user-id: USER_ID" \
  -d '{
    "title": "My First Form",
    "description": "Testing the backend"
  }'

# Get all forms
curl http://localhost:3000/api/requirements/forms \
  -H "x-user-id: USER_ID"
```

## 🗄️ Database Connection Details

```
Host: localhost
Port: 3306
Database: website_studio
Username: website_studio
Password: secure_password_123
```

Test connection:
```bash
mysql -u website_studio -p website_studio -h localhost
# Enter password: secure_password_123
```

## 📁 Project Structure

```
website_studio/
├── packages/
│   ├── frontend/          # React 18 UI
│   │   ├── src/
│   │   │   ├── pages/     # FormBuilder, Dashboard, LandingPage
│   │   │   ├── components/RequirementsForm/sections/
│   │   │   ├── hooks/     # useRequirementsForm
│   │   │   └── utils/     # requirementsAPI client
│   │   └── package.json
│   │
│   ├── backend/           # Express REST API
│   │   ├── src/
│   │   │   ├── index.ts   # Main server
│   │   │   ├── routes/    # API endpoints
│   │   │   ├── services/  # Database operations
│   │   │   ├── middleware/# Auth, file upload
│   │   │   ├── config/    # Database config
│   │   │   └── database/  # DB initialization
│   │   └── package.json
│   │
│   └── shared/            # TypeScript types
│       └── src/types.ts
│
├── BACKEND_SETUP.md       # Detailed setup guide
├── COMPREHENSIVE_FORM_GUIDE.md
├── GETTING_STARTED.md
└── docker-compose-mysql.yml
```

## 📋 Form Sections

All 9 sections capture comprehensive business information:

1. **🏢 Business Info** - Company identification and basics
2. **🎯 Market Analysis** - Target audience and goals
3. **📋 Project Info** - Project objectives and timeline
4. **⭐ Features** - Website features with priorities
5. **⚙️ Technology** - Tech stack preferences
6. **🎨 Design** - Design style and requirements
7. **📝 Content & SEO** - Content strategy and optimization
8. **💰 Budget** - Budget allocation and resources
9. **🔒 Security & Compliance** - Security and compliance needs

## 🔄 Frontend-Backend Integration

### Authentication Flow

1. User registers/logs in on frontend
2. Backend returns JWT token
3. Frontend stores token in localStorage
4. Frontend sends token with each API request

### Form Data Flow

1. User fills form sections on frontend
2. Frontend calls `saveForm()` hook
3. Hook sends PATCH request to backend
4. Backend stores JSON data in database
5. Frontend updates progress bar
6. User can reload and form persists

### File Upload Flow

1. User uploads file from form
2. Frontend sends multipart/form-data
3. Backend validates and stores file
4. File info stored in database
5. User can download or delete files

## 🐛 Common Issues

### "Cannot GET /api/..."
- Backend not running
- Check port 3000 is not blocked
- Verify CORS configuration

### "Cannot find module '@website-studio/shared'"
- Run `npm install` in backend directory
- Verify shared package.json exists

### "Port 3000 already in use"
- Kill existing process: `lsof -i :3000 && kill -9 <PID>`
- Or use different port: `PORT=3001 npm run dev`

### Database connection refused
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database and user were created

### Form not saving
- Check backend is running
- Verify JWT token in localStorage
- Check browser console for errors
- Check backend logs for SQL errors

## 📚 Documentation

- **BACKEND_SETUP.md** - Detailed backend setup and API documentation
- **COMPREHENSIVE_FORM_GUIDE.md** - Form sections and fields documentation
- **GETTING_STARTED.md** - Project overview
- **README.md** - General information

## 🎯 Next Steps

After startup:

1. ✅ Register a user account on the UI
2. ✅ Create a new form
3. ✅ Fill out all 9 sections
4. ✅ Verify data persists by reloading
5. ✅ Test file upload functionality
6. ✅ Add comments to form
7. ✅ Submit form and check status changes

## 🚀 Deployment Ready

The stack is ready for deployment:

- Backend: Deploy Express server to Node.js hosting (Heroku, Railway, DigitalOcean)
- Frontend: Deploy React app to Vercel or Netlify
- Database: Use managed MySQL (AWS RDS, DigitalOcean, PlanetScale)
- Files: Use S3 or similar for file uploads

## ⚠️ Before Production

1. Change all default passwords
2. Update JWT_SECRET to secure value
3. Enable HTTPS
4. Set up proper CORS origins
5. Enable rate limiting
6. Set up database backups
7. Enable application monitoring
8. Review security best practices in BACKEND_SETUP.md

---

**Need help?** Check the detailed guides or review the troubleshooting section in BACKEND_SETUP.md
