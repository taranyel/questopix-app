CREATE TABLE location
(
    location_id SERIAL PRIMARY KEY,
    description VARCHAR(200)
);

CREATE TABLE coordinate
(
    coordinate_id SERIAL PRIMARY KEY,
    latitude      DOUBLE PRECISION,
    longitude     DOUBLE PRECISION,
    location_id   INTEGER,
    FOREIGN KEY (location_id) REFERENCES location (location_id)
);

CREATE TABLE q_user
(
    user_id   SERIAL PRIMARY KEY,
    name      VARCHAR(100),
    surname   VARCHAR(100),
    email     VARCHAR(50) UNIQUE,
    username  VARCHAR(50) UNIQUE,
    firstName VARCHAR(50),
    lastName  VARCHAR(50)
);

CREATE TABLE game
(
    game_id             CHAR(36) PRIMARY KEY,
    name                VARCHAR(100),
    description         VARCHAR(200),
    cover_image         VARCHAR(100),
    start_text          VARCHAR(100),
    end_text            VARCHAR(100),
    expected_duration   INTEGER,
    mental_difficulty   INTEGER,
    physical_difficulty INTEGER,
    is_public           BOOLEAN,
    is_published        BOOLEAN,
    user_id             INTEGER,
    FOREIGN KEY (user_id) REFERENCES q_user (user_id)
);

CREATE TABLE stage
(
    stage_id    SERIAL PRIMARY KEY,
    name        VARCHAR(100),
    description VARCHAR(200),
    image       VARCHAR(100),
    stage_type  VARCHAR(50),
    stage_order INTEGER,
    game_id     CHAR(36),
    location_id INTEGER,
    FOREIGN KEY (game_id) REFERENCES game (game_id),
    FOREIGN KEY (location_id) REFERENCES location (location_id)
);

CREATE TABLE action
(
    action_id    SERIAL PRIMARY KEY,
    action_type  VARCHAR(50),
    content      TEXT,
    score_change INTEGER,
    action_order INTEGER,
    stage_id     INTEGER,
    FOREIGN KEY (stage_id) REFERENCES stage (stage_id)
);