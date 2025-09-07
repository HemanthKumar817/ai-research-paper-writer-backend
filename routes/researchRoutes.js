const express = require('express');
const { generateOutline, generateSection, generateReferences, polishText, exportPaper } = require('../controllers/researchController');
const { authenticate } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/generate-outline', authenticate, generateOutline);
router.post('/generate-section', authenticate, generateSection);
router.post('/generate-references', authenticate, generateReferences);
router.post('/polish-text', authenticate, polishText);
router.post('/export', authenticate, exportPaper);

module.exports = router;
