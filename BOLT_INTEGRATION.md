# Bolt AI Frontend Integration Guide

This backend is ready to connect with Bolt AI for frontend development. Follow these steps to create a complete AI Research Paper Writer application.

## Backend Setup (Complete)
Your Node.js + Express backend is ready with all endpoints. To start:

1. Install dependencies: `npm install`
2. Create `.env` file with your API keys
3. Start server: `npm start` (runs on port 5000)

## Bolt AI Frontend Instructions

Use this prompt in Bolt AI to create the frontend:

```
Create a React frontend for an AI Research Paper Writer that connects to a Node.js backend running on localhost:5000.

Features needed:
1. **Authentication Pages**
   - Login/Register forms
   - JWT token storage in localStorage
   - Protected routes

2. **Main Dashboard**
   - Topic input form
   - Generate outline button (POST /generate-outline)
   - Section-by-section editing interface
   - Real-time text polishing (POST /polish-text)

3. **Paper Builder Interface**
   - Outline display with expandable sections
   - "Generate Section" buttons for each part (POST /generate-section)
   - Rich text editor for manual editing
   - References generator (POST /generate-references)
   - Citation format selector (APA, MLA, IEEE)

4. **Export Features**
   - Export to PDF/DOCX button (POST /export)
   - Download generated files
   - Save drafts functionality

5. **UI/UX Requirements**
   - Clean, academic-focused design
   - Progress indicators for AI generation
   - Toast notifications for success/errors
   - Responsive design for mobile/tablet

6. **Technical Requirements**
   - Use axios for API calls
   - Include Authorization headers with JWT tokens
   - Error handling for API failures
   - Loading states during AI generation
   - Form validation

API Endpoints:
- POST /auth/register - { email, password }
- POST /auth/login - { email, password } → returns { token }
- POST /generate-outline - { topic } → structured outline
- POST /generate-section - { section, context } → expanded paragraphs
- POST /generate-references - { topic } → reference list
- POST /polish-text - { text } → refined text
- POST /export - { paper, format } → downloadable file

All research endpoints require Authorization: Bearer <token> header.

Use modern React with hooks, Tailwind CSS for styling, and create a professional academic interface.
```

## Backend API Documentation

### Authentication Endpoints

#### POST /auth/register
```json
Request: { "email": "user@example.com", "password": "password123" }
Response: { "message": "User registered successfully" }
```

#### POST /auth/login
```json
Request: { "email": "user@example.com", "password": "password123" }
Response: { "token": "jwt_token_here" }
```

### Research Endpoints (Require Authentication)

#### POST /generate-outline
```json
Request: { "topic": "Machine Learning in Healthcare" }
Response: {
  "abstract": "...",
  "introduction": "...",
  "literature_review": "...",
  "methodology": "...",
  "conclusion": "..."
}
```

#### POST /generate-section
```json
Request: { 
  "section": "Introduction", 
  "context": "This paper explores ML applications in medical diagnosis" 
}
Response: { "paragraphs": ["Paragraph 1...", "Paragraph 2...", "Paragraph 3..."] }
```

#### POST /generate-references
```json
Request: { "topic": "Machine Learning in Healthcare" }
Response: {
  "references": [
    {
      "title": "AI in Research",
      "author": "Smith et al.",
      "year": 2022,
      "format": "APA"
    }
  ]
}
```

#### POST /polish-text
```json
Request: { "text": "Raw academic text that needs improvement..." }
Response: { "polished": "Refined and polished academic text..." }
```

#### POST /export
```json
Request: { 
  "paper": {
    "title": "Research Paper Title",
    "abstract": "...",
    "introduction": "...",
    // ... other sections
  },
  "format": "pdf"
}
Response: File download
```

## CORS Configuration
The backend is configured with CORS to accept requests from any origin during development.

## Environment Variables Needed
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-research-paper-writer
JWT_SECRET=your_jwt_secret_here
OPENAI_API_KEY=your_openai_api_key_here
```

## Next Steps
1. Copy the Bolt AI prompt above
2. Paste it into Bolt AI
3. Let Bolt create your React frontend
4. Start both backend (port 5000) and frontend
5. Test the complete application

The backend handles all AI processing, authentication, and file exports while the frontend provides the user interface.
