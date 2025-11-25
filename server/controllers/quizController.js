const db = require('../config/db');

exports.getAllQuizzes = (req, res) => {
    db.query('SELECT * FROM quizzes ORDER BY created_at DESC', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.addQuiz = (req, res) => {
    const { question, answer } = req.body;
    const sql = 'INSERT INTO quizzes (question, answer) VALUES (?, ?)';
    db.query(sql, [question, answer], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ success: true, id: result.insertId, message: 'Quiz ajouté' });
    });
};

exports.deleteQuiz = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM quizzes WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ success: true, message: 'Quiz supprimé' });
    });
};
exports.updateQuiz = (req, res) => {
    const { id } = req.params;
    const { question, answer } = req.body;

    const sql = 'UPDATE quizzes SET question = ?, answer = ? WHERE id = ?';

    db.query(sql, [question, answer, id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ success: true, message: 'Question mise à jour' });
    });
};