// server/routes/quizRoutes.js
const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');

router.get('/', quizController.getAllQuizzes);
router.post('/', quizController.addQuiz);
router.delete('/:id', quizController.deleteQuiz);
router.put('/:id', quizController.updateQuiz); // <--- AJOUTER CETTE LIGNE

module.exports = router;