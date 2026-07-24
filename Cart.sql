use novelora;

create table Cart (
	cart_id int not null auto_increment primary key,
    user_id int not null,
    book_id int not null,
    quantity int not null,
    created_at timestamp default current_timestamp,
    constraint fk_cart_user foreign key(user_id) references Users (user_id) on delete cascade,
    constraint fk_cart_book foreign key(book_id) references books(book_id) on delete cascade);
    
DELIMITER $$

CREATE PROCEDURE AddToCart
(
    IN p_user_id INT,
    IN p_book_id INT,
    OUT p_message VARCHAR(100)
)
BEGIN

    DECLARE v_count INT;

    SELECT COUNT(*)
    INTO v_count
    FROM Cart
    WHERE user_id = p_user_id
      AND book_id = p_book_id;

    IF v_count = 0 THEN

        INSERT INTO Cart
        (
            user_id,
            book_id,
            quantity
        )
        VALUES
        (
            p_user_id,
            p_book_id,
            1
        );

        SET p_message = 'Book added to cart';

    ELSE

        UPDATE Cart
        SET quantity = quantity + 1
        WHERE user_id = p_user_id
          AND book_id = p_book_id;

        SET p_message = 'Book quantity updated';

    END IF;

END $$

DELIMITER ;

select * from cart;



DELIMITER $$

CREATE PROCEDURE GetCart
(
    IN p_user_id INT
)
BEGIN

    SELECT
        c.cart_id,
        b.book_id,
        b.title,
        b.author,
        b.price,
        b.image_url,
        c.quantity,
        (b.price * c.quantity) AS total_price
    FROM Cart c
    INNER JOIN Books b
        ON c.book_id = b.book_id
    WHERE c.user_id = p_user_id;

END $$

DELIMITER ;


DELIMITER $$

CREATE PROCEDURE IncreaseCartQuantity(
    IN p_cart_id INT
)
BEGIN

    UPDATE Cart
    SET quantity = quantity + 1
    WHERE cart_id = p_cart_id;

END $$

DELIMITER ;

DELIMITER $$

CREATE PROCEDURE DecreaseCartQuantity(
    IN p_cart_id INT
)
BEGIN

    UPDATE Cart
    SET quantity = quantity - 1
    WHERE cart_id = p_cart_id
    AND quantity > 1;

END $$

DELIMITER ;

select * from cart;



DELIMITER $$
CREATE PROCEDURE RemoveFromCart(
    IN p_cart_id INT
)
BEGIN

    DELETE FROM Cart
    WHERE cart_id = p_cart_id;

END $$

DELIMITER ;