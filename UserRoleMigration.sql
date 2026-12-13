USE Novelora;
SET SQL_SAFE_UPDATES = 0;

-- ============================================================
-- 1. Create user_role table & seed existing roles (Admin, User)
-- ============================================================
CREATE TABLE IF NOT EXISTS user_role (
    role_id INT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO user_role (role_name) VALUES ('Admin'), ('User');

-- ============================================================
-- 2. Add user_role_id column to users table & migrate data
-- ============================================================
SET @col_role_id_exists = 0;
SELECT COUNT(*) INTO @col_role_id_exists
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'Novelora'
  AND TABLE_NAME = 'users'
  AND COLUMN_NAME = 'user_role_id';

SET @add_col_sql = IF(@col_role_id_exists = 0,
    'ALTER TABLE users ADD COLUMN user_role_id INT NULL AFTER password;',
    'SELECT "user_role_id column already exists";');
PREPARE stmt FROM @add_col_sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Migrate existing role string values into user_role_id (if legacy role column exists)
SET @col_legacy_role_exists = 0;
SELECT COUNT(*) INTO @col_legacy_role_exists
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'Novelora'
  AND TABLE_NAME = 'users'
  AND COLUMN_NAME = 'role';

SET @migrate_sql = IF(@col_legacy_role_exists > 0,
    'UPDATE users u INNER JOIN user_role r ON LOWER(u.role) = LOWER(r.role_name) SET u.user_role_id = r.role_id WHERE u.user_id > 0;',
    'SELECT "Legacy role column already migrated";');
PREPARE stmt_mig FROM @migrate_sql;
EXECUTE stmt_mig;
DEALLOCATE PREPARE stmt_mig;

-- Default any remaining NULL user_role_id to 'User'
UPDATE users
SET user_role_id = (SELECT role_id FROM user_role WHERE role_name = 'User' LIMIT 1)
WHERE user_id > 0 AND user_role_id IS NULL;

SET SQL_SAFE_UPDATES = 1;

-- Make user_role_id NOT NULL and add foreign key constraint
ALTER TABLE users MODIFY COLUMN user_role_id INT NOT NULL;

SET @fk_exists = 0;
SELECT COUNT(*) INTO @fk_exists
FROM information_schema.TABLE_CONSTRAINTS
WHERE TABLE_SCHEMA = 'Novelora'
  AND TABLE_NAME = 'users'
  AND CONSTRAINT_NAME = 'fk_users_user_role';

SET @fk_sql = IF(@fk_exists = 0,
    'ALTER TABLE users ADD CONSTRAINT fk_users_user_role FOREIGN KEY (user_role_id) REFERENCES user_role(role_id);',
    'SELECT "fk_users_user_role already exists";');
PREPARE stmt_fk FROM @fk_sql;
EXECUTE stmt_fk;
DEALLOCATE PREPARE stmt_fk;

-- Drop legacy role column if it still exists
SET @drop_role_sql = IF(@col_legacy_role_exists > 0,
    'ALTER TABLE users DROP COLUMN role;',
    'SELECT "Legacy role column already dropped";');
PREPARE stmt_drop FROM @drop_role_sql;
EXECUTE stmt_drop;
DEALLOCATE PREPARE stmt_drop;

-- ============================================================
-- 3. Update Stored Procedures to use user_role_id + user_role
-- ============================================================

-- LoginUser
DROP PROCEDURE IF EXISTS LoginUser;
DELIMITER $$
CREATE PROCEDURE LoginUser(
    IN p_username VARCHAR(250),
    IN p_password VARCHAR(250),
    OUT p_out_userid INT,
    OUT p_out_username VARCHAR(250),
    OUT p_out_role VARCHAR(50),
    OUT p_emailid VARCHAR(300),
    OUT p_name VARCHAR(300),
    OUT p_message VARCHAR(100)
)
BEGIN
    IF EXISTS (
        SELECT 1 FROM users
        WHERE user_name = p_username AND password = p_password
    ) THEN
        SELECT
            u.user_id,
            u.user_name,
            u.full_name,
            u.email_id,
            r.role_name
        INTO
            p_out_userid,
            p_out_username,
            p_name,
            p_emailid,
            p_out_role
        FROM users u
        INNER JOIN user_role r ON u.user_role_id = r.role_id
        WHERE u.user_name = p_username
          AND u.password = p_password
        LIMIT 1;

        SET p_message = 'SUCCESS';
    ELSE
        SET p_out_userid = NULL;
        SET p_out_username = NULL;
        SET p_out_role = NULL;
        SET p_emailid = NULL;
        SET p_name = NULL;
        SET p_message = 'Invalid Username or Password';
    END IF;
END $$
DELIMITER ;

-- RegisterUser
DROP PROCEDURE IF EXISTS RegisterUser;
DELIMITER $$
CREATE PROCEDURE RegisterUser(
    IN p_username VARCHAR(200),
    IN p_fullname VARCHAR(200),
    IN p_emailid VARCHAR(500),
    IN p_password VARCHAR(100),
    OUT p_message VARCHAR(400)
)
BEGIN
    DECLARE v_user_role_id INT;
    SELECT role_id INTO v_user_role_id FROM user_role WHERE role_name = 'User' LIMIT 1;

    IF EXISTS (
        SELECT 1 FROM users
        WHERE user_name = p_username OR email_id = p_emailid
    ) THEN
        SET p_message = 'Username or Email already exists';
    ELSE
        INSERT INTO users(user_name, full_name, email_id, password, user_role_id)
        VALUES (p_username, p_fullname, p_emailid, p_password, v_user_role_id);
        SET p_message = 'Registration Successfull!!';
    END IF;
END $$
DELIMITER ;

-- AddUser
DROP PROCEDURE IF EXISTS AddUser;
DELIMITER $$
CREATE PROCEDURE AddUser(
    IN p_full_name VARCHAR(200),
    IN p_username VARCHAR(200),
    IN p_emailid VARCHAR(500),
    IN p_role VARCHAR(100),
    IN p_password VARCHAR(200),
    OUT p_message VARCHAR(300)
)
BEGIN
    DECLARE v_role_id INT;
    SELECT role_id INTO v_role_id FROM user_role WHERE LOWER(role_name) = LOWER(p_role) LIMIT 1;
    IF v_role_id IS NULL THEN
        SELECT role_id INTO v_role_id FROM user_role WHERE role_name = 'User' LIMIT 1;
    END IF;

    IF EXISTS (SELECT 1 FROM users WHERE user_name = p_username) THEN
        SET p_message = 'Username already exists';
    ELSEIF EXISTS (SELECT 1 FROM users WHERE email_id = p_emailid) THEN
        SET p_message = 'Email ID already exists';
    ELSE
        INSERT INTO users(user_name, full_name, email_id, password, user_role_id)
        VALUES (p_username, p_full_name, p_emailid, p_password, v_role_id);
        SET p_message = 'New User Added Successfully';
    END IF;
END $$
DELIMITER ;

-- UpdateUserRole
DROP PROCEDURE IF EXISTS UpdateUserRole;
DELIMITER $$
CREATE PROCEDURE UpdateUserRole(
    IN p_userid INT,
    IN p_user_role VARCHAR(100),
    OUT p_message VARCHAR(100)
)
BEGIN
    DECLARE v_role_id INT;
    SELECT role_id INTO v_role_id FROM user_role WHERE LOWER(role_name) = LOWER(p_user_role) LIMIT 1;

    IF EXISTS (SELECT 1 FROM users WHERE user_id = p_userid) AND v_role_id IS NOT NULL THEN
        UPDATE users
        SET user_role_id = v_role_id
        WHERE user_id = p_userid;
        SET p_message = 'User Role changed successfully!';
    ELSE
        SET p_message = 'Failed to change role';
    END IF;
END $$
DELIMITER ;

-- GetUserProfile
DROP PROCEDURE IF EXISTS GetUserProfile;
DELIMITER $$
CREATE PROCEDURE GetUserProfile(
    IN p_user_id INT
)
BEGIN
    SELECT 
        u.user_id,
        u.user_name,
        u.full_name,
        u.email_id,
        u.password,
        r.role_name AS role,
        u.profile_pic_url,
        u.created_at
    FROM users u
    INNER JOIN user_role r ON u.user_role_id = r.role_id
    WHERE u.user_id = p_user_id;
END $$
DELIMITER ;
