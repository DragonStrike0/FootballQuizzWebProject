document.addEventListener('DOMContentLoaded', () => {
    // Éléments du DOM
    const loginView = document.getElementById('login-view');
    const dashboardView = document.getElementById('dashboard-view');
    const adminSection = document.getElementById('admin-section');
    const quizList = document.getElementById('quiz-list');
    const userDisplay = document.getElementById('user-display');

    // Variable globale pour stocker les quiz chargés
    let currentQuizzes = [];

    // Boutons
    document.getElementById('login-btn').addEventListener('click', handleLogin);
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.getElementById('add-quiz-btn').addEventListener('click', handleAddQuiz);

    // Vérification au démarrage
    if (isAuthenticated()) {
        renderDashboard();
    } else {
        loginView.classList.remove('hidden');
    }

    // --- GESTION AUTH ---
    async function handleLogin() {
        const userIn = document.getElementById('username').value;
        const passIn = document.getElementById('password').value;
        if(await login(userIn, passIn)) {
            renderDashboard();
        }
    }

    function handleLogout() {
        logout();
        quizList.innerHTML = '';
        loginView.classList.remove('hidden');
        dashboardView.classList.add('hidden');
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    }

    function renderDashboard() {
        const user = getUser();
        if (!user) return handleLogout();

        loginView.classList.add('hidden');
        dashboardView.classList.remove('hidden');

        userDisplay.innerHTML = `${user.username} <span style="font-size:0.6em; opacity:0.8">(${user.role})</span>`;

        if(user.role === 'admin') {
            adminSection.classList.remove('hidden');
        } else {
            adminSection.classList.add('hidden');
        }

        loadQuizzes();
    }

    // --- LOGIQUE DU QUIZ INTERACTIF ---

    async function loadQuizzes() {
        const quizzes = await apiCall('/quizzes');
        currentQuizzes = quizzes; // Stocker pour la vérification
        quizList.innerHTML = '';

        if(!quizzes || quizzes.length === 0) {
            quizList.innerHTML = '<p style="color:white; text-align:center;">No matches scheduled yet.</p>';
            return;
        }

        quizzes.forEach((q, index) => {
            const div = document.createElement('div');
            div.className = 'quiz-card';

            // On crée un ID unique pour l'input et le container de résultat
            const inputId = `input-${q.id}`;
            const resultId = `result-${q.id}`;

            let html = `
                <div class="question-text">
                    <i class="far fa-futbol"></i>
                    <span>${q.question}</span>
                </div>

                <div id="${resultId}">
                    <div class="quiz-input-group">
                        <input type="text" id="${inputId}" class="quiz-input" placeholder="Your answer..." autocomplete="off">
                        <button class="check-btn" onclick="verifyAnswer(${q.id}, '${q.answer.replace(/'/g, "\\'")}')">SHOOT!</button>
                    </div>
                </div>
            `;

            // Bouton suppression (Admin seulement)
            if(getUser().role === 'admin') {
                html += `
                    <div class="admin-controls-icons">
                        <i class="fas fa-edit edit-icon" onclick="editQuizItem(${q.id}, '${q.question.replace(/'/g, "\\'")}', '${q.answer.replace(/'/g, "\\'")}')" title="VAR Check (Edit)"></i>
                        <i class="fas fa-trash-alt delete-icon" onclick="deleteQuizItem(${q.id})" title="Red Card (Delete)"></i>
                    </div>
                `;
            }

            div.innerHTML = html;
            quizList.appendChild(div);
        });
    }

    // Fonction globale pour vérifier la réponse
    window.verifyAnswer = function(id, correctAnswer) {
        const inputEl = document.getElementById(`input-${id}`);
        const resultEl = document.getElementById(`result-${id}`);
        const userAnswer = inputEl.value.trim();

        if(!userAnswer) return; // Ne rien faire si vide

        // Comparaison souple (minuscule, sans espaces inutiles)
        const isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();

        if(isCorrect) {
            // Affichage GOAL (Vert)
            resultEl.innerHTML = `
                <div class="feedback-msg feedback-correct">
                    GOAL! ⚽<br>
                    <span class="correct-answer-text">Well done!</span>
                </div>
            `;
        } else {
            // Affichage MISS (Rouge)
            resultEl.innerHTML = `
                <div class="feedback-msg feedback-wrong">
                    MISS! ❌<br>
                    <span class="correct-answer-text">Correct answer: <strong>${correctAnswer}</strong></span>
                </div>
            `;
        }
    };

    // --- GESTION CRUD (Admin) ---

    async function handleAddQuiz() {
        const question = document.getElementById('new-question').value;
        const answer = document.getElementById('new-answer').value;

        if(question && answer) {
            await apiCall('/quizzes', 'POST', { question, answer });
            document.getElementById('new-question').value = '';
            document.getElementById('new-answer').value = '';
            loadQuizzes();
        }
    }

    window.deleteQuizItem = async (id) => {
        if(confirm('Red Card? Delete this question?')) {
            await apiCall(`/quizzes/${id}`, 'DELETE');
            loadQuizzes();
        }
    };
});
// Fonction EDIT (Update)
window.editQuizItem = async (id, oldQuestion, oldAnswer) => {
    // On utilise des prompts simples pour aller vite (valide pour le projet)
    const newQuestion = prompt("Edit Question:", oldQuestion);
    if (newQuestion === null) return; // Annulé

    const newAnswer = prompt("Edit Answer:", oldAnswer);
    if (newAnswer === null) return; // Annulé

    if (newQuestion && newAnswer) {
        await apiCall(`/quizzes/${id}`, 'PUT', { question: newQuestion, answer: newAnswer });
        loadQuizzes(); // Recharger la liste
    }
};