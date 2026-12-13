USE Novelora;

/*
  Novelora order normalization migration.
  Review and execute manually. This script is intentionally not executed by agents.
*/

/* Prerequisite: run UserProfile.sql first so user_addresses exists. */
ALTER TABLE user_addresses
    ADD COLUMN state_code VARCHAR(20) NULL AFTER state,
    MODIFY COLUMN pincode VARCHAR(20) NOT NULL;

DROP PROCEDURE IF EXISTS AddOrUpdateAddress;

DELIMITER $$

CREATE PROCEDURE AddOrUpdateAddress(
    IN p_address_id INT,
    IN p_user_id INT,
    IN p_address_type VARCHAR(50),
    IN p_country VARCHAR(100),
    IN p_country_code VARCHAR(8),
    IN p_phone VARCHAR(30),
    IN p_house_no VARCHAR(100),
    IN p_street VARCHAR(200),
    IN p_city VARCHAR(100),
    IN p_state VARCHAR(100),
    IN p_state_code VARCHAR(20),
    IN p_pincode VARCHAR(20),
    IN p_is_default BOOLEAN,
    OUT p_out_address_id INT,
    OUT p_message VARCHAR(100)
)
BEGIN
    IF p_is_default = TRUE THEN
        UPDATE user_addresses SET is_default = FALSE WHERE user_id = p_user_id;
    END IF;

    IF p_address_id IS NOT NULL AND p_address_id > 0
       AND EXISTS (SELECT 1 FROM user_addresses WHERE address_id = p_address_id AND user_id = p_user_id) THEN
        UPDATE user_addresses
        SET address_type = p_address_type,
            country = p_country,
            country_code = p_country_code,
            phone = p_phone,
            house_no = p_house_no,
            street = p_street,
            city = p_city,
            state = p_state,
            state_code = p_state_code,
            pincode = p_pincode,
            is_default = p_is_default
        WHERE address_id = p_address_id AND user_id = p_user_id;
        SET p_out_address_id = p_address_id;
        SET p_message = 'Address updated successfully';
    ELSE
        INSERT INTO user_addresses (
            user_id, address_type, country, country_code, phone, house_no,
            street, city, state, state_code, pincode, is_default
        ) VALUES (
            p_user_id, p_address_type, p_country, p_country_code, p_phone, p_house_no,
            p_street, p_city, p_state, p_state_code, p_pincode, p_is_default
        );
        SET p_out_address_id = LAST_INSERT_ID();
        SET p_message = 'Address added successfully';
    END IF;
END$$

DELIMITER ;

DROP PROCEDURE IF EXISTS GetUserAddresses;

DELIMITER $$

CREATE PROCEDURE GetUserAddresses(IN p_user_id INT)
BEGIN
    SELECT address_id, user_id, address_type, country, country_code, phone,
           house_no, street, city, state, state_code, pincode, is_default, created_at
    FROM user_addresses
    WHERE user_id = p_user_id
    ORDER BY is_default DESC, address_id DESC;
END$$

DELIMITER ;

/* 1. Add the normalized order fields while legacy address columns still exist. */
/* address_id, shipping_charges, offers_used, and offer_code already exist in this database. */

/* 2. Preserve existing order addresses in user_addresses before removing duplication. */
INSERT INTO user_addresses (
    user_id, address_type, phone, house_no, street, city, state, pincode, is_default
)
SELECT
    o.user_id,
    'Order',
    o.phone,
    o.house_no,
    o.street,
    o.city,
    o.state,
    o.pincode,
    FALSE
FROM orders o
WHERE NOT EXISTS (
    SELECT 1
    FROM user_addresses a
    WHERE a.user_id = o.user_id
      AND COALESCE(a.phone, '') = COALESCE(o.phone, '')
      AND a.house_no = o.house_no
      AND a.street = o.street
      AND a.city = o.city
      AND a.state = o.state
      AND a.pincode = o.pincode
);

UPDATE orders o
JOIN user_addresses a
  ON a.user_id = o.user_id
 AND COALESCE(a.phone, '') = COALESCE(o.phone, '')
 AND a.house_no = o.house_no
 AND a.street = o.street
 AND a.city = o.city
 AND a.state = o.state
 AND a.pincode = o.pincode
SET o.address_id = a.address_id
WHERE o.address_id IS NULL;

/* 3. Convert legacy text statuses to the numeric status model. */
UPDATE orders
SET order_status = CASE LOWER(TRIM(order_status))
    WHEN 'pending' THEN 1
    WHEN 'initiated' THEN 1
    WHEN 'processing' THEN 2
    WHEN 'transit' THEN 3
    WHEN 'shipped' THEN 3
    WHEN 'delivered' THEN 4
    WHEN 'cancelled' THEN 5
    WHEN 'canceled' THEN 5
    WHEN 'returned' THEN 6
    ELSE 1
END
WHERE order_id IS NOT NULL;

ALTER TABLE orders
    MODIFY order_status TINYINT UNSIGNED NOT NULL DEFAULT 1,
    MODIFY address_id INT NOT NULL,
    ADD CONSTRAINT fk_orders_address
        FOREIGN KEY (address_id) REFERENCES user_addresses(address_id),
    ADD CONSTRAINT chk_orders_status
        CHECK (order_status BETWEEN 1 AND 6),
    ADD CONSTRAINT chk_orders_offers_used
        CHECK (offers_used IN (0, 1));

/* The order now references an address; it no longer duplicates address fields. */
ALTER TABLE orders
    DROP COLUMN full_name,
    DROP COLUMN house_no,
    DROP COLUMN street,
    DROP COLUMN city,
    DROP COLUMN state,
    DROP COLUMN pincode;

/* 4. View used by customer order history and order detail screens. */
DROP VIEW IF EXISTS order_details_view;

CREATE VIEW order_details_view AS
SELECT
    o.order_id,
    o.user_id,
    o.email,
    o.phone,
    o.order_status,
    o.payment_method,
    o.subtotal,
    o.shipping_charges AS shipping_charge,
    o.offers_used,
    o.offer_code,
    o.total_amount,
    o.order_date,
    u.full_name,
    a.address_type,
    a.country,
    a.country_code,
    a.house_no,
    a.street,
    a.city,
    a.state,
    a.pincode,
    oi.order_item_id,
    oi.book_id,
    oi.quantity,
    oi.price,
    b.title,
    b.author,
    b.image_url
FROM orders o
JOIN users u ON u.user_id = o.user_id
LEFT JOIN user_addresses a ON a.address_id = o.address_id
JOIN order_items oi ON oi.order_id = o.order_id
JOIN books b ON b.book_id = oi.book_id;

/* 5. Place order using an address reference. New orders start at status 1. */
DROP PROCEDURE IF EXISTS PlaceOrder;

DELIMITER $$

CREATE PROCEDURE PlaceOrder(
    IN p_user_id INT,
    IN p_address_id INT,
    IN p_email VARCHAR(200),
    IN p_phone VARCHAR(30),
    IN p_payment_method VARCHAR(50),
    IN p_subtotal DECIMAL(10,2),
    IN p_shipping_charges DECIMAL(10,2),
    IN p_offers_used TINYINT,
    IN p_offer_code VARCHAR(100),
    IN p_total_amount DECIMAL(10,2)
)
BEGIN
    DECLARE v_order_id INT;

    IF NOT EXISTS (
        SELECT 1 FROM user_addresses
        WHERE address_id = p_address_id AND user_id = p_user_id
    ) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Selected address does not belong to the user';
    END IF;

    IF p_offers_used NOT IN (0, 1) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Invalid offer flag';
    END IF;

    START TRANSACTION;

    INSERT INTO orders (
        user_id, address_id, email, phone, payment_method, subtotal,
        shipping_charges, offers_used, offer_code, total_amount
    ) VALUES (
        p_user_id, p_address_id, p_email, p_phone, p_payment_method, p_subtotal,
        p_shipping_charges, p_offers_used, p_offer_code, p_total_amount
    );

    SET v_order_id = LAST_INSERT_ID();

    INSERT INTO order_items (order_id, book_id, quantity, price)
    SELECT v_order_id, c.book_id, c.quantity, b.price
    FROM cart c
    JOIN books b ON b.book_id = c.book_id
    WHERE c.user_id = p_user_id;

    DELETE FROM cart WHERE user_id = p_user_id;
    COMMIT;
END$$

DELIMITER ;

/* 6. Customer order history reads from the normalized view. */
DROP PROCEDURE IF EXISTS GetUserOrders;

DELIMITER $$

CREATE PROCEDURE GetUserOrders(IN p_user_id INT)
BEGIN
    SELECT *
    FROM order_details_view
    WHERE user_id = p_user_id
    ORDER BY order_date DESC;
END$$

DELIMITER ;

/* 7. Admin order list and controlled status updates. */
DROP PROCEDURE IF EXISTS GetAdminOrders;

DELIMITER $$

CREATE PROCEDURE GetAdminOrders()
BEGIN
    SELECT
        o.order_id,
        o.user_id,
        u.full_name,
        o.email,
        o.phone,
        a.country,
        a.country_code,
        a.house_no,
        a.street,
        a.city,
        a.state,
        a.pincode,
        o.payment_method,
        o.subtotal,
        o.shipping_charges AS shipping_charge,
        o.offers_used,
        o.offer_code,
        o.total_amount,
        o.order_status,
        o.order_date
    FROM orders o
    JOIN users u ON u.user_id = o.user_id
    LEFT JOIN user_addresses a ON a.address_id = o.address_id
    ORDER BY o.order_date DESC;
END$$

DELIMITER ;

DROP PROCEDURE IF EXISTS UpdateOrderStatus;

DELIMITER $$

CREATE PROCEDURE UpdateOrderStatus(
    IN p_order_id INT,
    IN p_order_status TINYINT,
    OUT p_message VARCHAR(100)
)
BEGIN
    IF p_order_status NOT BETWEEN 1 AND 6 THEN
        SET p_message = 'Invalid order status';
    ELSEIF NOT EXISTS (SELECT 1 FROM orders WHERE order_id = p_order_id) THEN
        SET p_message = 'Order not found';
    ELSE
        UPDATE orders SET order_status = p_order_status WHERE order_id = p_order_id;
        SET p_message = 'Order status updated successfully';
    END IF;
END$$

DELIMITER ;
