USE quiz_app;

-- 1. Clear previous data
TRUNCATE TABLE quizzes;

-- 2. Insert 20 Football questions in English
INSERT INTO quizzes (question, answer) VALUES
                                           ('Who won the first World Cup in 1930?', 'Uruguay'),
                                           ('Who is the only player to have won three World Cups?', 'Pele'),
                                           ('What is the nickname of the Brazilian national team?', 'The Selecao'),
                                           ('In which city is the Camp Nou stadium located?', 'Barcelona'),
                                           ('How many players are on the pitch per team (standard)?', '11'),
                                           ('Who scored the famous "Hand of God" goal in 1986?', 'Diego Maradona'),
                                           ('Which country won the 2018 World Cup?', 'France'),
                                           ('Who is the only goalkeeper to have won the Ballon d''Or?', 'Lev Yashin'),
                                           ('What is the standard duration of a football match?', '90 minutes'),
                                           ('Which club holds the record for most Champions League titles (as of 2024)?', 'Real Madrid'),
                                           ('In which year did Zinedine Zidane headbutt Marco Materazzi?', '2006'),
                                           ('Which player holds the record for the most Ballon d''Or awards?', 'Lionel Messi'),
                                           ('What is the match between FC Barcelona and Real Madrid called?', 'El Clasico'),
                                           ('Which country has won the most World Cups?', 'Brazil'),
                                           ('Which manager is nicknamed "The Special One"?', 'Jose Mourinho'),
                                           ('In which country was the 2014 World Cup hosted?', 'Brazil'),
                                           ('Which English club plays at Old Trafford?', 'Manchester United'),
                                           ('Which color card results in an immediate sending off?', 'Red Card'),
                                           ('Who is the top scorer in the history of the Champions League?', 'Cristiano Ronaldo'),
                                           ('Who was the captain of France during the 1998 World Cup?', 'Didier Deschamps');