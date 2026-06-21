# API Examples & Usage Guide

## 🔌 REST API Endpoints

### Authentication Header
All requests require the `x-user-id` header:
```
x-user-id: 123
```

---

## 📋 Form Management

### Create a New Form
```bash
curl -X POST http://localhost:3000/api/requirements/forms \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "title": "E-Commerce Website",
    "description": "Complete redesign of our online store"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "form": {
      "id": 1,
      "userId": 123,
      "title": "E-Commerce Website",
      "description": "Complete redesign of our online store",
      "status": "draft",
      "progress": 0,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },
    "projectInfo": null,
    "features": [],
    "techPreferences": null,
    "designRequirements": null,
    "budget": null
  },
  "message": "Form created successfully"
}
```

### Get All Forms (for current user)
```bash
curl http://localhost:3000/api/requirements/forms \
  -H "x-user-id: 123"
```

### Get Specific Form
```bash
curl http://localhost:3000/api/requirements/forms/1 \
  -H "x-user-id: 123"
```

### Update Form Status & Progress
```bash
curl -X PATCH http://localhost:3000/api/requirements/forms/1 \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "status": "submitted",
    "progress": 45,
    "title": "Updated E-Commerce Website"
  }'
```

### Delete Form
```bash
curl -X DELETE http://localhost:3000/api/requirements/forms/1 \
  -H "x-user-id: 123"
```

---

## 📝 Project Information

### Update Project Info
```bash
curl -X PUT http://localhost:3000/api/requirements/forms/1/project-info \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "projectName": "E-Commerce Platform v2",
    "projectGoal": "Increase sales by 40% through improved UX",
    "targetAudience": "B2C online shoppers aged 18-45",
    "budget": "$50,000 - $100,000",
    "timeline": "4-6 months",
    "primaryObjective": "Modernize platform with mobile-first design"
  }'
```

---

## ⭐ Features Management

### Add Feature
```bash
curl -X POST http://localhost:3000/api/requirements/forms/1/features \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "featureName": "User Authentication",
    "description": "Social login with Google, Facebook, and email",
    "priority": "high",
    "category": "Security"
  }'
```

### Add Multiple Features
```bash
# Feature 1: Search functionality
curl -X POST http://localhost:3000/api/requirements/forms/1/features \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "featureName": "Advanced Search",
    "description": "Filter by category, price, ratings, availability",
    "priority": "high",
    "category": "Core"
  }'

# Feature 2: Shopping cart
curl -X POST http://localhost:3000/api/requirements/forms/1/features \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "featureName": "Shopping Cart",
    "description": "Add/remove items, save for later, checkout",
    "priority": "high",
    "category": "Core"
  }'

# Feature 3: Wishlist
curl -X POST http://localhost:3000/api/requirements/forms/1/features \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "featureName": "Wishlist",
    "description": "Save products for future purchase",
    "priority": "medium",
    "category": "UX"
  }'
```

### Update Feature
```bash
curl -X PATCH http://localhost:3000/api/requirements/forms/1/features/5 \
  -H "Content-Type: application/json" \
  -H "x-user-id: 123" \
  -d '{
    "featureName": "Advanced Search with AI",
    "priority": "high"
  }'
```

### Delete Feature
```bash
curl -X DELETE http://localhost:3000/api/requirements/forms/1/features/5 \
  -H "x-user-id: 123"
```

---

## 🎨 Frontend Integration Examples

### React Component Usage

#### Using the Hook
```typescript
import { useRequirementsForm } from '@/hooks/useRequirementsForm';

function MyComponent() {
  const {
    formData,
    loading,
    saving,
    error,
    createForm,
    saveForm,
    addFeature,
  } = useRequirementsForm();

  const handleCreateForm = async () => {
    try {
      await createForm('My Project', 'Description here');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button onClick={handleCreateForm} disabled={saving}>
      {saving ? 'Creating...' : 'Create New Form'}
    </button>
  );
}
```

#### Using the API Directly
```typescript
import { requirementsAPI } from '@/utils/requirementsAPI';

async function createAndPopulateForm() {
  try {
    // Create form
    const form = await requirementsAPI.createForm(
      'Website Redesign',
      'Complete redesign project'
    );

    console.log('Form created:', form.form.id);

    // Add features
    await requirementsAPI.addFeature(form.form.id, {
      featureName: 'Mobile Responsive Design',
      priority: 'high',
      category: 'Core',
    });

    await requirementsAPI.addFeature(form.form.id, {
      featureName: 'Dark Mode Support',
      priority: 'medium',
      category: 'UX',
    });

    // Update project info
    await requirementsAPI.updateProjectInfo(form.form.id, {
      projectName: 'Website Redesign 2024',
      projectGoal: 'Modernize platform',
      budget: '$50,000',
      timeline: '3 months',
    });

    // Get updated form
    const updated = await requirementsAPI.getForm(form.form.id);
    console.log('Updated form:', updated);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

---

## 📊 Data Examples

### Full Form Structure
```json
{
  "form": {
    "id": 1,
    "userId": 123,
    "title": "E-Commerce Platform",
    "description": "Complete redesign",
    "status": "in-review",
    "progress": 75,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T14:45:00Z"
  },
  "projectInfo": {
    "id": 1,
    "formId": 1,
    "projectName": "E-Commerce v2",
    "projectGoal": "Increase conversions",
    "targetAudience": "Ages 18-45, online shoppers",
    "budget": "$50,000 - $100,000",
    "timeline": "4-6 months",
    "primaryObjective": "Mobile-first redesign"
  },
  "features": [
    {
      "id": 1,
      "formId": 1,
      "featureName": "User Authentication",
      "description": "Google, Facebook, Email login",
      "priority": "high",
      "category": "Security",
      "createdAt": "2024-01-15T10:35:00Z"
    },
    {
      "id": 2,
      "formId": 1,
      "featureName": "Advanced Search",
      "description": "Multi-filter search with AI suggestions",
      "priority": "high",
      "category": "Core",
      "createdAt": "2024-01-15T10:40:00Z"
    }
  ],
  "techPreferences": {
    "id": 1,
    "formId": 1,
    "frontendFramework": "react",
    "backendFramework": "node.js",
    "databaseType": "postgresql",
    "hostingPlatform": "aws",
    "sslRequired": true,
    "performanceRequirements": "Page load < 2s",
    "scalabilityNeeds": "Handle 100k concurrent users"
  },
  "designRequirements": {
    "id": 1,
    "formId": 1,
    "designStyle": "modern",
    "colorPreferences": "Primary: #667eea, Secondary: #764ba2",
    "brandGuidelinesUrl": "https://brand.example.com/guidelines",
    "logoNeeded": true,
    "responsiveDesign": true,
    "accessibilityRequirements": "WCAG 2.1 AA",
    "preferredFonts": "Inter, Roboto"
  },
  "budget": {
    "id": 1,
    "formId": 1,
    "totalBudget": 75000,
    "budgetCurrency": "USD",
    "budgetBreakdown": "Design 20%, Dev 50%, QA 20%, Deploy 10%",
    "teamSize": 6,
    "requiredSkills": "React, Node.js, PostgreSQL, DevOps",
    "existingResources": "Current design system, API docs",
    "budgetContingency": 15
  }
}
```

---

## 🔄 Common Workflows

### Workflow 1: Create Form and Add Features
```typescript
async function createProjectForm() {
  // Step 1: Create form
  const form = await requirementsAPI.createForm(
    'Social Media Platform',
    'New social networking app'
  );
  const formId = form.form.id;

  // Step 2: Add project information
  await requirementsAPI.updateProjectInfo(formId, {
    projectName: 'SocialNet Mobile App',
    projectGoal: 'Connect millions of users',
    targetAudience: 'Ages 16-35',
    budget: '$500,000',
    timeline: '12 months',
  });

  // Step 3: Add features
  const features = [
    'User Registration & Profile',
    'Feed with Posts',
    'Real-time Messaging',
    'Notifications System',
    'Media Upload',
  ];

  for (const feature of features) {
    await requirementsAPI.addFeature(formId, {
      featureName: feature,
      priority: 'high',
      category: 'Core',
    });
  }

  // Step 4: Set technology preferences
  const form = await requirementsAPI.getForm(formId);
  return form;
}
```

### Workflow 2: Update Form Status
```typescript
async function submitFormForReview(formId: number) {
  // Update status and progress
  const updated = await requirementsAPI.updateForm(formId, {
    status: 'submitted',
    progress: 100,
  });

  return updated;
}
```

---

## 🚨 Error Handling

```typescript
async function safeFormOperation(fn: () => Promise<any>) {
  try {
    const result = await fn();
    console.log('✅ Success:', result);
    return result;
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('❌ Network error:', error.message);
    } else {
      console.error('❌ Error:', error);
    }
    throw error;
  }
}

// Usage
safeFormOperation(() => requirementsAPI.createForm('My Project'));
```

---

## 📈 Performance Tips

1. **Batch Operations**: Group multiple adds/updates
2. **Debounce Saves**: Use debouncing for auto-save
3. **Pagination**: Implement pagination for large feature lists
4. **Caching**: Cache form data client-side
5. **Lazy Loading**: Load sections on demand

---

## 🔐 Security Considerations

- Always validate user ID in backend
- Implement JWT tokens instead of header-based auth
- Add rate limiting on API endpoints
- Validate all input data
- Use HTTPS in production
- Implement proper CORS policies
