const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
    const { username, password } = req.body;

    const sql = 'SELECT * FROM users WHERE username = ?';

    db.query(sql, [username], async (err, results) => {
        if (err) return res.status(500).json({ error: 'Erreur serveur' });

        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'Utilisateur inconnu' });
        }

        const user = results[0];


        let match = await bcrypt.compare(password, user.password);

        if (!match && password === user.password) {
            match = true;
        }

        if (match) {
            const token = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                success: true,
                token: token, 
                user: { id: user.id, username: user.username, role: user.role }
            });
        } else {
            res.status(401).json({ success: false, message: 'Mot de passe incorrect' });
        }
    });
};