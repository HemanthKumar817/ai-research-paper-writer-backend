const express = require('express');
const router = express.Router();

// Health check endpoint for frontend
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'AI Research Paper Writer API is running',
    timestamp: new Date().toISOString()
  });
});

// API info endpoint
router.get('/api/info', (req, res) => {
  res.json({
    name: 'AI Research Paper Writer API',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /auth/register',
        login: 'POST /auth/login'
      },
      research: {
        generateOutline: 'POST /generate-outline',
        generateSection: 'POST /generate-section', 
        generateReferences: 'POST /generate-references',
        polishText: 'POST /polish-text',
        export: 'POST /export'
      }
    }
  });
});

module.exports = router;
