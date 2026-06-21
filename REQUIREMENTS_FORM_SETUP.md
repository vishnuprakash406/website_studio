# Requirements Analysis Form - Setup Guide

## 📋 Overview

This requirements analysis form system allows clients to submit detailed specifications for website projects. It includes:

- **MySQL Database** with 15+ interconnected tables
- **Backend API** (Node.js + Express) with REST endpoints
- **React Frontend UI** with multi-section form interface
- **Docker Setup** for easy deployment

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- MySQL 8.0 (or use Docker)

### 1. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Update .env with your configuration
nano .env
```

### 2. Database Setup

#### Option A: Using Docker
```bash
# Start MySQL in Docker
docker-compose -f docker-compose.override.yml up -d mysql

# Initialize database
mysql -h localhost -u website_studio -p < database/schema.sql
# Enter password: secure_password_123
```

#### Option B: Manual MySQL Setup
```bash
# Connect to MySQL
mysql -u root -p

# Create database and user
CREATE DATABASE website_studio;
CREATE USER 'website_studio'@'localhost' IDENTIFIED BY 'secure_password_123';
GRANT ALL PRIVILEGES ON website_studio.* TO 'website_studio'@'localhost';
FLUSH PRIVILEGES;

# Import schema
mysql -h localhost -u website_studio -p website_studio < database/schema.sql
```

### 3. Backend Setup

```bash
cd packages/backend

# Install dependencies
npm install

# Add mysql2 package if not already installed
npm install mysql2

# Start backend server
npm run dev
# Server runs on http://localhost:3000
```

### 4. Frontend Setup

```bash
cd packages/frontend

# Install dependencies
npm install

# Start frontend dev server
npm run dev
# Frontend runs on http://localhost:5173
```

### 5. Using Docker Compose (All-in-One)

```bash
# Build and start all services
docker-compose -f docker-compose.override.yml up -d

# Check service status
docker-compose ps

# View logs
docker-compose logs -f

# Access services:
# - Frontend: http://localhost:5173
# - Backend API: http://localhost:3000
# - PhpMyAdmin: http://localhost:8080
```

## 📁 File Structure

```
database/
├── schema.sql                 # MySQL database schema

packages/
├── shared/
│   └── src/
│       └── requirementTypes.ts   # TypeScript types & interfaces
├── backend/
│   └── src/
│       ├── services/
│       │   └── requirementsService.ts    # Database operations
│       └── routes/
│           └── requirements.routes.ts    # API endpoints
└── frontend/
    └── src/
        ├── pages/
        │   └── RequirementsForm.tsx      # Main form component
        ├── components/
        │   └── RequirementsForm/
        │       ├── sections/
        │       │   ├── ProjectInfoSection.tsx
        │       │   ├── FeaturesSection.tsx
        │       │   ├── TechPreferencesSection.tsx
        │       │   ├── DesignSection.tsx
        │       │   └── BudgetSection.tsx
        │       └── RequirementsForm.css
        └── utils/
            └── requirementsAPI.ts        # API client
```

## 🔌 Backend Integration

### Initialize Service in Backend

Add this to your backend `index.ts` or main server file:

```typescript
import express from 'express';
import { createConnectionPool } from './services/requirementsService';
import { RequirementsFormService } from './services/requirementsService';
import requirementsRouter, { initializeRequirementsRouter } from './routes/requirements.routes';

const app = express();
app.use(express.json());

// Initialize database connection pool
const pool = createConnectionPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'website_studio',
  password: process.env.DB_PASSWORD || 'secure_password_123',
  database: process.env.DB_NAME || 'website_studio',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Initialize requirements service
const formService = new RequirementsFormService(pool);
const requirementsRoutes = initializeRequirementsRouter(formService);

// Use routes
app.use('/api/requirements', requirementsRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

## 🎨 Frontend Integration

### Add to Navigation

```typescript
// In your main navigation component
import RequirementsForm from '@/pages/RequirementsForm';

const routes = [
  { path: '/requirements/new', component: RequirementsForm },
  { path: '/requirements/:id', component: RequirementsForm },
];
```

### Using the Form

```typescript
import RequirementsForm from '@/pages/RequirementsForm';

// Create new form
<RequirementsForm />

// Edit existing form
<RequirementsForm formId={123} />

// With save callback
<RequirementsForm 
  formId={123}
  onSave={(data) => console.log('Form saved:', data)}
/>
```

## 🔑 API Endpoints

### Forms
- `POST /api/requirements/forms` - Create new form
- `GET /api/requirements/forms` - Get all user forms
- `GET /api/requirements/forms/:formId` - Get specific form
- `PATCH /api/requirements/forms/:formId` - Update form
- `DELETE /api/requirements/forms/:formId` - Delete form

### Project Info
- `PUT /api/requirements/forms/:formId/project-info` - Update project info

### Features
- `POST /api/requirements/forms/:formId/features` - Add feature
- `PATCH /api/requirements/forms/:formId/features/:featureId` - Update feature
- `DELETE /api/requirements/forms/:formId/features/:featureId` - Delete feature

## 🗄️ Database Tables

| Table | Purpose |
|-------|---------|
| `users` | User accounts |
| `requirements_forms` | Main form records |
| `project_info` | Project overview |
| `website_features` | Feature list |
| `tech_preferences` | Technology stack |
| `design_requirements` | Design & UX specs |
| `functional_requirements` | Functional specs |
| `non_functional_requirements` | Performance/Security |
| `content_requirements` | Content & CMS |
| `integration_requirements` | Third-party integrations |
| `milestones` | Project timeline |
| `budget_resources` | Budget & team info |
| `form_comments` | Comments & feedback |
| `form_attachments` | File uploads |
| `form_revisions` | Version history |

## 🔐 Authentication

The current implementation uses a simple header-based authentication:

```typescript
// Add x-user-id header to all requests
headers: {
  'x-user-id': localStorage.getItem('userId') || '',
}
```

**TODO**: Implement proper JWT authentication

## 📊 Features

### Current
✅ Multi-section form with 5 main categories
✅ Real-time field validation
✅ Progress tracking
✅ Feature management with priority levels
✅ Budget calculations
✅ Responsive design

### Planned
- [ ] File attachments upload
- [ ] Comments & collaboration
- [ ] Form templates
- [ ] Export to PDF/Word
- [ ] Email notifications
- [ ] Role-based access control
- [ ] Advanced analytics/reporting

## 🐛 Troubleshooting

### MySQL Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
- Check MySQL is running: `mysql -u root -p`
- Verify connection details in `.env`
- Check firewall settings

### Frontend API Errors
```
Error: Failed to fetch form
```
- Check backend server is running on port 3000
- Verify `REACT_APP_API_URL` in frontend `.env`
- Check CORS configuration in backend

### Form Not Loading
- Check browser console for errors
- Verify user ID is set: `localStorage.getItem('userId')`
- Check network tab in browser DevTools

## 📝 Next Steps

1. **User Authentication**: Implement JWT-based auth
2. **File Upload**: Add file attachment functionality
3. **Email Notifications**: Send form submission emails
4. **Analytics**: Track form completion rates
5. **Templates**: Create reusable form templates
6. **Export**: Generate PDF/Word documents from forms

## 📞 Support

For issues or questions, refer to the main [README.md](../README.md)
