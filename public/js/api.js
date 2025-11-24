const API_URL = 'http://localhost:3000/api';

// Fonction générique pour appeler l'API
async function apiCall(endpoint, method = 'GET', body = null) {
    // Récupérer le token stocké dans le LocalStorage
    const token = localStorage.getItem('jwt_token');

    const headers = { 'Content-Type': 'application/json' };

    // Si on a un token, on l'ajoute aux headers (Standard Authorization: Bearer)
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const options = {
        method,
        headers
    };

    if (body) options.body = JSON.stringify(body);

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);

        // Gestion des erreurs 401 (Token expiré ou invalide)
        if (response.status === 401) {
            alert("Session expirée, veuillez vous reconnecter.");
            localStorage.removeItem('jwt_token'); // On nettoie le LocalStorage [cite: 129]
            localStorage.removeItem('user_info');
            window.location.reload();
            return;
        }

        return await response.json();
    } catch (error) {
        console.error('Erreur API:', error);
        alert('Erreur de communication avec le serveur');
    }
}