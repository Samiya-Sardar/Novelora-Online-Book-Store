USE Novelora;

-- 1. Add profile_pic_url column to users if not present
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM information_schema.COLUMNS 
WHERE TABLE_SCHEMA = 'Novelora' 
  AND TABLE_NAME = 'users' 
  AND COLUMN_NAME = 'profile_pic_url';

SET @alter_sql = IF(@col_exists = 0, 
    'ALTER TABLE users ADD COLUMN profile_pic_url VARCHAR(500) NULL AFTER role;', 
    'SELECT "profile_pic_url column already exists";');
PREPARE stmt FROM @alter_sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 2. Create user_addresses table
CREATE TABLE IF NOT EXISTS user_addresses (
    address_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    address_type VARCHAR(50) NOT NULL DEFAULT 'Home',
    phone VARCHAR(20) NULL,
    house_no VARCHAR(100) NOT NULL,
    street VARCHAR(200) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_address_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 3. Stored Procedure: AddOrUpdateAddress
DROP PROCEDURE IF EXISTS AddOrUpdateAddress;
DELIMITER $$
CREATE PROCEDURE AddOrUpdateAddress(
    IN p_address_id INT,
    IN p_user_id INT,
    IN p_address_type VARCHAR(50),
    IN p_phone VARCHAR(20),
    IN p_house_no VARCHAR(100),
    IN p_street VARCHAR(200),
    IN p_city VARCHAR(100),
    IN p_state VARCHAR(100),
    IN p_pincode VARCHAR(10),
    IN p_is_default BOOLEAN,
    OUT p_out_address_id INT,
    OUT p_message VARCHAR(100)
)
BEGIN
    IF p_is_default = TRUE THEN
        UPDATE user_addresses 
        SET is_default = FALSE 
        WHERE user_id = p_user_id;
    END IF;

    IF p_address_id IS NOT NULL AND p_address_id > 0 AND EXISTS (SELECT 1 FROM user_addresses WHERE address_id = p_address_id AND user_id = p_user_id) THEN
        UPDATE user_addresses
        SET address_type = p_address_type,
            phone = p_phone,
            house_no = p_house_no,
            street = p_street,
            city = p_city,
            state = p_state,
            pincode = p_pincode,
            is_default = p_is_default
        WHERE address_id = p_address_id AND user_id = p_user_id;
        
        SET p_out_address_id = p_address_id;
        SET p_message = 'Address updated successfully';
    ELSE
        INSERT INTO user_addresses (
            user_id, address_type, phone, house_no, street, city, state, pincode, is_default
        ) VALUES (
            p_user_id, p_address_type, p_phone, p_house_no, p_street, p_city, p_state, p_pincode, p_is_default
        );
        
        SET p_out_address_id = LAST_INSERT_ID();
        SET p_message = 'Address added successfully';
    END IF;
END $$
DELIMITER ;

-- 4. Stored Procedure: GetUserAddresses
DROP PROCEDURE IF EXISTS GetUserAddresses;
DELIMITER $$
CREATE PROCEDURE GetUserAddresses(
    IN p_user_id INT
)
BEGIN
    SELECT 
        address_id,
        user_id,
        address_type,
        phone,
        house_no,
        street,
        city,
        state,
        pincode,
        is_default,
        created_at
    FROM user_addresses
    WHERE user_id = p_user_id
    ORDER BY is_default DESC, address_id DESC;
END $$
DELIMITER ;

-- 5. Stored Procedure: DeleteUserAddress
DROP PROCEDURE IF EXISTS DeleteUserAddress;
DELIMITER $$
CREATE PROCEDURE DeleteUserAddress(
    IN p_address_id INT,
    IN p_user_id INT,
    OUT p_message VARCHAR(100)
)
BEGIN
    DELETE FROM user_addresses 
    WHERE address_id = p_address_id AND user_id = p_user_id;
    
    SET p_message = 'Address deleted successfully';
END $$
DELIMITER ;

-- 6. Stored Procedure: UpdateUserProfile
DROP PROCEDURE IF EXISTS UpdateUserProfile;
DELIMITER $$
CREATE PROCEDURE UpdateUserProfile(
    IN p_user_id INT,
    IN p_user_name VARCHAR(100),
    IN p_full_name VARCHAR(200),
    IN p_email_id VARCHAR(500),
    IN p_password VARCHAR(100),
    IN p_profile_pic_url VARCHAR(500),
    OUT p_message VARCHAR(100)
)
BEGIN
    -- Check if username or email already taken by another user
    IF EXISTS (
        SELECT 1 FROM users 
        WHERE (user_name = p_user_name OR email_id = p_email_id) 
          AND user_id != p_user_id
    ) THEN
        SET p_message = 'Username or Email is already in use by another account';
    ELSE
        UPDATE users
        SET user_name = IFNULL(p_user_name, user_name),
            full_name = IFNULL(p_full_name, full_name),
            email_id = IFNULL(p_email_id, email_id),
            password = IF(p_password IS NOT NULL AND p_password != '', p_password, password),
            profile_pic_url = IF(p_profile_pic_url IS NOT NULL, p_profile_pic_url, profile_pic_url)
        WHERE user_id = p_user_id;
        
        SET p_message = 'Profile updated successfully';
    END IF;
END $$
DELIMITER ;

-- 7. Stored Procedure: GetUserProfile
DROP PROCEDURE IF EXISTS GetUserProfile;
DELIMITER $$
CREATE PROCEDURE GetUserProfile(
    IN p_user_id INT
)
BEGIN
    SELECT 
        user_id,
        user_name,
        full_name,
        email_id,
        password,
        role,
        profile_pic_url,
        created_at
    FROM users
    WHERE user_id = p_user_id;
END $$
DELIMITER ;
