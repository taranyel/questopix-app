INSERT INTO q_user (username, first_name, last_name, email)
VALUES ('user', 'testuser', 'testuser', 'user@gmail.com');

INSERT INTO game (game_id, cover_image, name, description, creator_username, is_public, is_published,
                  expected_duration, mental_difficulty, physical_difficulty, end_text, start_text)
VALUES ('5d0a64a4-46a5-460e-ae93-1b4d93e6fbd0',
        'backend/questopix-service/game-service/src/main/java/pm2/questopix/game/uploads/img/default_image.png',
        'Test game 1', 'Test game 1', 'user', true, true,
        '30 minutes', 3, 2,
        'Congratulations! You have completed the game.',
        'Welcome to the game! Get ready for an adventure.');

INSERT INTO location (description)
VALUES ('Test location 1'),
      ('Test location 2'),
      ('Test location 3');

INSERT INTO coordinate (latitude, longitude, location_id)
VALUES (40.7128, -74.0060, 1),
       (34.0522, -118.2437, 2),
       (51.5074, -0.1278, 3);

INSERT INTO stage (name, description, image, stage_type, stage_order, game_id)
VALUES ('Test stage 1', 'Test stage 1',
        'backend/questopix-service/game-service/src/main/java/pm2/questopix/game/uploads/img/default_image.png',
        'MISSION', 1, '5d0a64a4-46a5-460e-ae93-1b4d93e6fbd0'),
       ('Test stage 2', 'Test stage 2',
        'backend/questopix-service/game-service/src/main/java/pm2/questopix/game/uploads/img/default_image.png',
        'FIND_PLACE', 2, '5d0a64a4-46a5-460e-ae93-1b4d93e6fbd0'),
       ('Test stage 3', 'Test stage 3',
        'backend/questopix-service/game-service/src/main/java/pm2/questopix/game/uploads/img/default_image.png',
        'QUIZ', 3, '5d0a64a4-46a5-460e-ae93-1b4d93e6fbd0');


INSERT INTO action (action_type, content, score_change, action_order, stage_id)
    VALUES ('TEXT', 'Test action 1', 10, 1, 1),
           ('IMAGE', 'Test action 2', 5, 2, 1),
           ('BUTTON', 'Test action 3', 15, 1, 2),
           ('QUESTION', 'Test action 4', 5, 2, 2),
           ('MULTICHOICE', 'Test action 5', 20, 1, 3),
           ('DISTANCE', 'Test action 6', 5, 2, 3);
