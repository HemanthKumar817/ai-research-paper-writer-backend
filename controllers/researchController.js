const aiService = require('../services/aiService');
const { saveExportedFile } = require('../services/exportService');

exports.generateOutline = async (req, res, next) => {
  try {
    const { topic } = req.body;
    if (!topic) {
      return res.status(400).json({ message: 'Topic is required' });
    }
    const outline = await aiService.generateOutline(topic);
    res.json({ outline });
  } catch (err) {
    next(err);
  }
};

exports.generateSection = async (req, res, next) => {
  try {
    const { section, context } = req.body;
    if (!section || !context) {
      return res.status(400).json({ message: 'Section and context are required' });
    }
    const paragraphs = await aiService.generateSection(section, context);
    res.json({ paragraphs });
  } catch (err) {
    next(err);
  }
};

exports.generateReferences = async (req, res, next) => {
  try {
    const { topic } = req.body;
    const references = await aiService.generateReferences(topic);
    res.json({ references });
  } catch (err) {
    next(err);
  }
};

exports.polishText = async (req, res, next) => {
  try {
    const { text } = req.body;
    const polished = await aiService.polishText(text);
    res.json({ polished });
  } catch (err) {
    next(err);
  }
};

exports.exportPaper = async (req, res, next) => {
  try {
    const { paper, format } = req.body;
    const filePath = await saveExportedFile(paper, format);
    res.download(filePath);
  } catch (err) {
    next(err);
  }
};
