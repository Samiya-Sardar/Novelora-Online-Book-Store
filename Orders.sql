use Novelora;

CREATE TABLE orders(
order_id INT PRIMARY KEY AUTO_INCREMENT,
user_id INT NOT NULL,
full_name VARCHAR(200) NOT NULL,
email VARCHAR(200) NOT NULL,
phone VARCHAR(20) NOT NULL,
house_no VARCHAR(100) NOT NULL,
street VARCHAR(200) NOT NULL,
city VARCHAR(100) NOT NULL,
state VARCHAR(100) NOT NULL,
pincode VARCHAR(10) NOT NULL,
payment_method VARCHAR(50) NOT NULL,
subtotal DECIMAL(10,2) NOT NULL,
shipping_charge DECIMAL(10,2) NOT NULL,
total_amount DECIMAL(10,2) NOT NULL,
order_status VARCHAR(50) DEFAULT 'Pending',
order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY(user_id)
REFERENCES users(user_id)
);

CREATE TABLE order_items(
order_item_id INT PRIMARY KEY AUTO_INCREMENT,
order_id INT NOT NULL,
book_id INT NOT NULL,
quantity INT NOT NULL,
price DECIMAL(10,2) NOT NULL,
FOREIGN KEY(order_id)
REFERENCES orders(order_id)
ON DELETE CASCADE,
FOREIGN KEY(book_id)
REFERENCES books(book_id));

drop procedure PlaceOrder;

DELIMITER $$

CREATE PROCEDURE PlaceOrder(

IN p_user_id INT,

IN p_full_name VARCHAR(200),

IN p_email VARCHAR(200),

IN p_phone VARCHAR(20),

IN p_house_no VARCHAR(100),

IN p_street VARCHAR(200),

IN p_city VARCHAR(100),

IN p_state VARCHAR(100),

IN p_pincode VARCHAR(10),

IN p_payment_method VARCHAR(50),

IN p_subtotal DECIMAL(10,2),

IN p_shipping_charge DECIMAL(10,2),

IN p_total_amount DECIMAL(10,2)

)

BEGIN

DECLARE v_order_id INT;

START TRANSACTION;

INSERT INTO orders(

user_id,
full_name,
email,
phone,
house_no,
street,
city,
state,
pincode,
payment_method,
subtotal,
shipping_charge,
total_amount

)

VALUES(

p_user_id,
p_full_name,
p_email,
p_phone,
p_house_no,
p_street,
p_city,
p_state,
p_pincode,
p_payment_method,
p_subtotal,
p_shipping_charge,
p_total_amount

);

SET v_order_id = LAST_INSERT_ID();

INSERT INTO order_items(

order_id,
book_id,
quantity,
price

)

SELECT

v_order_id,
c.book_id,
c.quantity,
b.price

FROM cart c

INNER JOIN books b
ON c.book_id = b.book_id

WHERE c.user_id = p_user_id;
DELETE FROM cart
WHERE user_id = p_user_id;
COMMIT;
END$$
DELIMITER ;

select * from users;
select * from cart;

select * from orders;
select * from order_items;




DELIMITER $$
CREATE PROCEDURE GetUserOrders(IN p_user_id INT)
BEGIN
SELECT
o.order_id,
o.order_date,
o.order_status,
o.total_amount,
oi.quantity,
b.book_id,
b.title,
b.author,
b.image_url,
b.price
FROM orders o
INNER JOIN order_items oi
ON o.order_id = oi.order_id
INNER JOIN books b
ON oi.book_id = b.book_id

WHERE o.user_id = p_user_id

ORDER BY o.order_date DESC;
END$$
DELIMITER ;