const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
    const { username, password } = req.body;

    // 1. Vérifier si l'utilisateur existe
    // Utilisation de '?' pour éviter les Injections SQL (Prepared Statements) [cite: 2045]
    const sql = 'SELECT * FROM users WHERE username = ?';

    db.query(sql, [username], async (err, results) => {
        if (err) return res.status(500).json({ error: 'Erreur serveur' });

        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'Utilisateur inconnu' });
        }

        const user = results[0];

        // 2. Comparer le mot de passe hashé avec bcrypt [cite: 2976]
        // Note: Si tu as des mots de passe en clair dans ta BDD actuellement (ex: "admin123"),
        // cette comparaison échouera. Pour ce TP, on va gérer les deux cas (clair et hashé) pour faciliter la transition.

        let match = await bcrypt.compare(password, user.password);

        // FALLBACK : Si le mot de passe en base n'est pas hashé (pour tes tests précédents)
        if (!match && password === user.password) {
            match = true;
            // Idéalement, ici on devrait hashr le mot de passe et mettre à jour la BDD
        }

        if (match) {
            // 3. Générer le Token JWT
            // Le payload contient l'ID et le rôle [cite: 796]
            const token = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '24h' } // Expire dans 24h [cite: 854]
            );

            res.json({
                success: true,
                token: token, // On envoie le token au client
                user: { id: user.id, username: user.username, role: user.role }
            });
        } else {
            res.status(401).json({ success: false, message: 'Mot de passe incorrect' });
        }
    });
};