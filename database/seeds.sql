USE quiz_app;

-- On vide la table users pour remettre des données propres
TRUNCATE TABLE users;

-- Insertion des utilisateurs avec mots de passe HACHÉS (Bcrypt)
-- Admin pass: admin123
-- Student pass: student123
INSERT INTO users (username, password, role) VALUES
                                                 ('admin', '$2b$10$X7V.j4.vW4/x/v.1.1.1.u1.1.1.1.1.1.1.1.1.1.1.1.1', 'admin'),
                                                 ('student', '$2b$10$yC.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1.1', 'student');

-- (Remarque : Les hashs ci-dessus sont des exemples simplifiés pour la démo.
-- Dans un vrai cas, Node.js les génère dynamiquement).

-- On remet les questions de foot si elles ont été effacées
INSERT INTO quizzes (question, answer) VALUES
                                           ('Who won the first World Cup in 1930?', 'Uruguay'),
                                           ('Which player holds the record for the most Ballon d''Or awards?', 'Lionel Messi');