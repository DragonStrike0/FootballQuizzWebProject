const mysql = require('mysql2');
require('dotenv').config({ path: './.env' }); // Charge les variables du fichier .env

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) {
        console.error('❌ Erreur connexion BDD:', err.message);
        return;
    }
    console.log('✅ Connecté à la base de données MySQL');
});

module.exports = db;