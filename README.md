# AI Research Paper Writer Backend

A Node.js + Express backend for generating, refining, and exporting academic research papers using AI.

## 🚀 Features

- **Modular Architecture**: Clean separation with routes, controllers, services, and models
- **JWT Authentication**: Secure user registration and login
- **AI-Powered Generation**: Integration with OpenAI API for content generation
- **Multiple Export Formats**: PDF and DOCX export capabilities
- **MongoDB Integration**: User data and project persistence
- **Citation Support**: Multiple citation formats (APA, MLA, IEEE)
- **Middleware Stack**: Error handling, request logging, and authentication

## 📁 Project Structure

```
├── controllers/         # Request handlers
├── middleware/         # Custom middleware functions
├── models/            # MongoDB schemas
├── routes/            # API route definitions
├── services/          # Business logic and external API calls
├── exports/           # Generated files storage
├── .env.example       # Environment variables template
└── app.js            # Main application file
```

## 🛠️ Setup Instructions

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd ai-research-paper-writer
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Required environment variables:
- `PORT`: Server port (default: 5000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `OPENAI_API_KEY`: Your OpenAI API key

### 4. Start the Server
```bash
# Production
npm start

# Development (with nodemon)
npm run dev
```

## 📚 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Research Paper Generation (Protected)
- `POST /generate-outline` - Generate paper outline
- `POST /generate-section` - Generate specific sections
- `POST /generate-references` - Generate references
- `POST /polish-text` - Refine and polish text
- `POST /export` - Export paper to PDF/DOCX

## 🔧 API Usage Examples

### Register a User
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Generate Outline
```bash
curl -X POST http://localhost:5000/generate-outline \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"topic":"Machine Learning in Healthcare"}'
```

### Generate Section
```bash
curl -X POST http://localhost:5000/generate-section \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"section":"Introduction","context":"ML applications in medical diagnosis"}'
```

## 🏗️ Architecture

### Controllers
Handle HTTP requests and responses, delegating business logic to services.

### Services
- **aiService.js**: OpenAI API integration for text generation
- **exportService.js**: PDF/DOCX file generation and export

### Models
- **User.js**: User authentication and profile data
- **Project.js**: Research paper projects and drafts

### Middleware
- **authMiddleware.js**: JWT token validation
- **errorHandler.js**: Global error handling
- **requestLogger.js**: Request logging

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected routes
- Input validation
- Error handling without sensitive data exposure

## 🚀 Deployment

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use secure JWT_SECRET
- Configure proper MongoDB URI
- Set up CORS for your frontend domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Integration with Bolt AI

This backend is designed to work seamlessly with Bolt AI. Simply:
1. Push this code to GitHub
2. Import the repository URL in Bolt AI
3. Configure your environment variables
4. Start building your frontend!

## 📞 Support

For issues and questions, please open a GitHub issue or contact the development team.
