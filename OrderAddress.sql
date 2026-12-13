USE Novelora;

-- 1. Create order_address table to store the shipping address snapshot for each order
CREATE TABLE IF NOT EXISTS order_address (
    order_address_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    address_id INT NULL,
    phone VARCHAR(20) NOT NULL,
    house_no VARCHAR(100) NOT NULL,
    street VARCHAR(200) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_order_address_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);

-- 2. Stored Procedure to save an order's shipping address into order_address
DROP PROCEDURE IF EXISTS SaveOrderAddress;
DELIMITER $$
CREATE PROCEDURE SaveOrderAddress(
    IN p_order_id INT,
    IN p_address_id INT,
    IN p_phone VARCHAR(20),
    IN p_house_no VARCHAR(100),
    IN p_street VARCHAR(200),
    IN p_city VARCHAR(100),
    IN p_state VARCHAR(100),
    IN p_pincode VARCHAR(10),
    OUT p_message VARCHAR(100)
)
BEGIN
    INSERT INTO order_address (
        order_id, address_id, phone, house_no, street, city, state, pincode
    ) VALUES (
        p_order_id, p_address_id, p_phone, p_house_no, p_street, p_city, p_state, p_pincode
    );

    SET p_message = 'Order address saved';
END $$
DELIMITER ;
