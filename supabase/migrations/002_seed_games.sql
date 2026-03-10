-- ===========================================
-- CrazyGames MVP — Seed Data
-- Run AFTER migration 001
-- ===========================================

insert into games (title, description, thumbnail_url, game_url, category, tags, play_count, featured) values

-- ACTION
('Bullet Force', 'Fast-paced multiplayer FPS shooter. Choose your weapons and dominate the battlefield.', 
 'https://img.gamedistribution.com/aissets/8c8f813d4e3e46dab138d8e061b5e1f0-512x512.jpg',
 'https://html5.gamedistribution.com/8c8f813d4e3e46dab138d8e061b5e1f0/', 
 'Action', ARRAY['fps','shooter','multiplayer'], 245800, true),

('Stickman Hook', 'Swing through levels as a stickman using a grappling hook. Master the physics!',
 'https://img.gamedistribution.com/aissets/5f82b95d92044b9bbd8ab8bbd3fd6e1e-512x512.jpg',
 'https://html5.gamedistribution.com/5f82b95d92044b9bbd8ab8bbd3fd6e1e/',
 'Action', ARRAY['stickman','physics','skill'], 198400, true),

('Superhero io', 'Battle royale with superpowers. Last hero standing wins.',
 'https://img.gamedistribution.com/aissets/5b8f4b3e7a9342b5a8e3e4f1b2c3d4e5-512x512.jpg',
 'https://html5.gamedistribution.com/aissets/5b8f4b3e7a9342b5a8e3e4f1b2c3d4e5/',
 'Action', ARRAY['battle royale','io game','superhero'], 87200, false),

-- PUZZLE
('2048', 'Slide numbered tiles on a grid to combine them and create the 2048 tile.',
 'https://img.gamedistribution.com/aissets/2048_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/2048game/',
 'Puzzle', ARRAY['2048','math','logic'], 1240000, true),

('Mahjong Classic', 'Match pairs of tiles to clear the board in this classic tile-matching game.',
 'https://img.gamedistribution.com/aissets/mahjong_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/mahjongclassic/',
 'Puzzle', ARRAY['mahjong','matching','classic'], 567000, false),

('Cut the Rope', 'Feed candy to Om Nom by cutting ropes in clever ways. Physics-based puzzle fun.',
 'https://img.gamedistribution.com/aissets/cuttherope_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/cuttherope/',
 'Puzzle', ARRAY['physics','candy','rope'], 423000, true),

('Wordle Unlimited', 'Guess the hidden 5-letter word in 6 tries. A new word every day.',
 'https://img.gamedistribution.com/aissets/wordle_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/wordleunlimited/',
 'Puzzle', ARRAY['word','daily','brain'], 890000, false),

-- RACING
('Madalin Stunt Cars 2', 'Drive insane supercars on massive stunt tracks. Multiplayer free roam!',
 'https://img.gamedistribution.com/aissets/madalinstuntcars2_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/madalinstuntcars2/',
 'Racing', ARRAY['cars','stunts','multiplayer'], 3450000, true),

('Road Rush Cars', 'Endless racing game. Dodge traffic and collect coins at high speed.',
 'https://img.gamedistribution.com/aissets/roadrushcars_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/roadrushcars/',
 'Racing', ARRAY['endless','traffic','cars'], 156000, false),

('Drift Hunters', 'Master the art of drifting. Earn points for perfect drifts and unlock cars.',
 'https://img.gamedistribution.com/aissets/drifthunters_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/drifthunters/',
 'Racing', ARRAY['drift','cars','tuning'], 2100000, true),

-- SPORTS
('Basketball Stars', 'Play 1v1 basketball against players worldwide. Perfect your shots and dunks.',
 'https://img.gamedistribution.com/aissets/basketballstars_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/basketballstars/',
 'Sports', ARRAY['basketball','1v1','sports'], 678000, true),

('Penalty Shooters 2', 'Score goals and save penalties in this intense football penalty shootout.',
 'https://img.gamedistribution.com/aissets/penaltyshooters2_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/penaltyshooters2/',
 'Sports', ARRAY['football','soccer','penalty'], 445000, false),

-- ARCADE
('Snake io', 'Classic snake game evolved into a massive multiplayer battle. Eat and grow!',
 'https://img.gamedistribution.com/aissets/snakeio_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/snakeio/',
 'Arcade', ARRAY['snake','io game','multiplayer'], 5600000, true),

('Bubble Shooter', 'Aim and shoot colored bubbles to make matches of three or more.',
 'https://img.gamedistribution.com/aissets/bubbleshooter_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/bubbleshooter/',
 'Arcade', ARRAY['bubbles','shooting','classic'], 2340000, false),

('Pac-Man', 'The timeless classic. Eat all dots while avoiding the ghosts.',
 'https://img.gamedistribution.com/aissets/pacman_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/pacmangame/',
 'Arcade', ARRAY['pacman','classic','retro'], 4500000, false),

-- STRATEGY
('Bloons Tower Defense', 'Place monkey towers to pop waves of balloons before they reach the end.',
 'https://img.gamedistribution.com/aissets/bloons_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/bloons/',
 'Strategy', ARRAY['tower defense','balloons','strategy'], 1200000, false),

('Chess', 'Play chess against AI opponents of varying difficulty or challenge friends online.',
 'https://img.gamedistribution.com/aissets/chess_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/chessgame/',
 'Strategy', ARRAY['chess','board game','thinking'], 2100000, false),

-- CASUAL
('Solitaire Classic', 'The all-time classic card game. Stack cards in order to win.',
 'https://img.gamedistribution.com/aissets/solitaire_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/solitaireclassic/',
 'Casual', ARRAY['cards','solitaire','classic'], 8900000, false),

('Cooking Fever', 'Run your own restaurant kitchen. Serve food fast to keep customers happy.',
 'https://img.gamedistribution.com/aissets/cookingfever_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/cookingfever/',
 'Casual', ARRAY['cooking','time management','restaurant'], 3400000, true),

-- PLATFORMER
('Geometry Dash Lite', 'Tap to fly and jump your way through dangerous passages and spiky obstacles.',
 'https://img.gamedistribution.com/aissets/geometrydash_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/geometrydashlite/',
 'Platformer', ARRAY['rhythm','dash','music'], 7600000, true),

('Super Mario Bros', 'Help Mario rescue Princess Peach through 8 worlds of classic platforming action.',
 'https://img.gamedistribution.com/aissets/supermario_512x512.jpg',
 'https://html5.gamedistribution.com/aissets/supermariobros/',
 'Platformer', ARRAY['mario','classic','nintendo'], 12000000, true),

-- SHOOTING
('Krunker.io', 'Fast-paced browser FPS. Choose your class and dominate in pixel-art arenas.',
 'https://img.gamedistribution.com/aissets/krunker_512x512.jpg',
 'https://krunker.io/',
 'Shooting', ARRAY['fps','io game','pixel'], 4200000, true),

('Shell Shockers', 'Play as an egg armed with guns. Crack your enemies before they crack you.',
 'https://img.gamedistribution.com/aissets/shellshockers_512x512.jpg',
 'https://shellshock.io/',
 'Shooting', ARRAY['fps','eggs','multiplayer'], 2800000, false);
