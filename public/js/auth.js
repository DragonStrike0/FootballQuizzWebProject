// Gestion de l'état utilisateur via LocalStorage

async function login(username, password) {
    const data = await apiCall('/auth/login', 'POST', { username, password });

    if (data.success) {
        // Sauvegarder le token et l'user dans le navigateur (Persistance) [cite: 82]
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('user_info', JSON.stringify(data.user)); // On stocke l'objet user en string [cite: 93]
        return true;
    } else {
        alert(data.message);
        return false;
    }
}

function logout() {
    // Supprimer les données du LocalStorage [cite: 129]
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_info');
    // Le rechargement de l'interface se fera dans app.js
}

function getUser() {
    // Récupérer l'user depuis le LocalStorage [cite: 112]
    const userStr = localStorage.getItem('user_info');
    if (userStr) {
        return JSON.parse(userStr); // On reconvertit le string en objet JSON [cite: 121]
    }
    return null;
}

function isAuthenticated() {
    return localStorage.getItem('jwt_token') !== null;
}