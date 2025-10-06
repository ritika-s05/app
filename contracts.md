# Portfolio Website - API Contracts & Integration Plan

## Overview
This document outlines the API contracts and integration plan for Ritika Sisodiya's AI/Data portfolio website. The frontend is built with React using mock data, and this plan details the backend implementation and integration strategy.

## Current Mock Data Structure

### 1. Personal Information
```javascript
personal: {
  name, title, tagline, description, email, phone, linkedin, location, image
}
```

### 2. Experience Data
```javascript
experience: [
  {
    id, title, company, location, duration, type, achievements[], technologies[]
  }
]
```

### 3. Projects Data
```javascript
projects: [
  {
    id, title, category, description, technologies[], image, github, demo, featured
  }
]
```

### 4. Skills Data
```javascript
skills: {
  "category": {
    items: [],
    level: number
  }
}
```

### 5. Additional Data
- Education array
- Publications array  
- Achievements array
- Interests array
- Testimonials array

## Backend API Endpoints to Implement

### 1. Profile Management
```
GET /api/profile - Get personal information
PUT /api/profile - Update personal information
POST /api/profile/image - Upload profile image
```

### 2. Experience Management
```
GET /api/experience - Get all experience entries
POST /api/experience - Create new experience entry
PUT /api/experience/:id - Update experience entry
DELETE /api/experience/:id - Delete experience entry
```

### 3. Projects Management
```
GET /api/projects - Get all projects
POST /api/projects - Create new project
PUT /api/projects/:id - Update project
DELETE /api/projects/:id - Delete project
POST /api/projects/:id/image - Upload project image
```

### 4. Skills Management
```
GET /api/skills - Get all skills categories
PUT /api/skills - Update skills (bulk update)
POST /api/skills/category - Add new skill category
```

### 5. Content Management
```
GET /api/education - Get education entries
PUT /api/education - Update education entries
GET /api/publications - Get publications
PUT /api/publications - Update publications  
GET /api/achievements - Get achievements
PUT /api/achievements - Update achievements
```

### 6. Contact & Blog
```
POST /api/contact - Submit contact form
GET /api/blog - Get blog posts (future feature)
POST /api/blog - Create blog post (future feature)
```

### 7. Analytics & Admin
```
GET /api/analytics/views - Get page view analytics
POST /api/analytics/visit - Track page visits
GET /api/admin/dashboard - Admin dashboard data
```

## Database Models (MongoDB)

### 1. User Profile Model
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  tagline: String,
  description: String,
  email: String,
  phone: String,
  linkedin: String,
  location: String,
  profileImage: String,
  updatedAt: Date
}
```

### 2. Experience Model
```javascript
{
  _id: ObjectId,
  title: String,
  company: String,
  location: String,
  duration: String,
  type: String,
  achievements: [String],
  technologies: [String],
  order: Number,
  createdAt: Date
}
```

### 3. Project Model
```javascript
{
  _id: ObjectId,
  title: String,
  category: String,
  description: String,
  technologies: [String],
  image: String,
  github: String,
  demo: String,
  featured: Boolean,
  order: Number,
  createdAt: Date
}
```

### 4. Skills Model
```javascript
{
  _id: ObjectId,
  category: String,
  items: [String],
  level: Number,
  order: Number
}
```

### 5. Contact Form Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  message: String,
  status: String, // 'new', 'read', 'responded'
  createdAt: Date
}
```

## Integration Strategy

### Phase 1: Basic CRUD Operations
1. Replace mock data with API calls in frontend components
2. Implement basic GET endpoints for all data types
3. Add loading states and error handling
4. Test data fetching and display

### Phase 2: Content Management
1. Add POST/PUT endpoints for content updates
2. Implement admin interface for content editing
3. Add image upload functionality
4. Add form validation and error handling

### Phase 3: Enhanced Features
1. Implement contact form backend
2. Add analytics tracking
3. Add search and filtering for projects
4. Implement blog functionality (optional)

### Phase 4: Optimization & Security
1. Add authentication for admin operations
2. Implement rate limiting
3. Add data caching
4. Optimize image storage and delivery

## Frontend Integration Changes Required

### 1. API Service Layer
Create `src/services/api.js` with methods for all API calls:
```javascript
- getProfile()
- getExperience() 
- getProjects()
- getSkills()
- submitContact()
```

### 2. State Management
Add React hooks for:
- Loading states
- Error handling  
- Data caching
- Form submissions

### 3. Component Updates
Update components to:
- Use API data instead of mock data
- Handle loading and error states
- Show success/error messages for form submissions
- Add admin editing interfaces (future)

## File Upload Strategy
- Use multer for handling file uploads
- Store images in `/uploads` directory
- Implement image resizing and optimization
- Add file type and size validation

## Testing Strategy
- Unit tests for API endpoints
- Integration tests for database operations
- Frontend component testing with mock API responses
- End-to-end testing for critical user flows

## Deployment Considerations
- Environment variables for database connection
- Image storage configuration
- CORS configuration for production
- Error logging and monitoring