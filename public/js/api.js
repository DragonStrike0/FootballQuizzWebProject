const API_URL = 'http://localhost:3000/api';

async function apiCall(endpoint, method = 'GET', body = null) {
    const token = localStorage.getItem('jwt_token');

    const headers = { 'Content-Type': 'application/json' };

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

        if (response.status === 401) {
            alert("Session expirée, veuillez vous reconnecter.");
            localStorage.removeItem('jwt_token'); 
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