
async function login(username, password) {
    const data = await apiCall('/auth/login', 'POST', { username, password });

    if (data.success) {
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('user_info', JSON.stringify(data.user)); 
        return true;
    } else {
        alert(data.message);
        return false;
    }
}

function logout() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_info');
}

function getUser() {
    const userStr = localStorage.getItem('user_info');
    if (userStr) {
        return JSON.parse(userStr); 
    }
    return null;
}

function isAuthenticated() {
    return localStorage.getItem('jwt_token') !== null;
}