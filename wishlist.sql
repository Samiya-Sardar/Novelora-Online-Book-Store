USE Novelora;

-- 1. Create Wishlist Table
CREATE TABLE IF NOT EXISTS Wishlist (
    wishlist_id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    book_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_wishlist_user FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    CONSTRAINT fk_wishlist_book FOREIGN KEY (book_id) REFERENCES Books (book_id) ON DELETE CASCADE,
    CONSTRAINT uq_user_book UNIQUE (user_id, book_id)
);

-- 2. Add To Wishlist Stored Procedure
DELIMITER $$
CREATE PROCEDURE AddToWishlist(
    IN p_user_id INT,
    IN p_book_id INT,
    OUT p_message VARCHAR(100)
)
BEGIN
    IF EXISTS (
        SELECT 1 FROM Wishlist
        WHERE user_id = p_user_id AND book_id = p_book_id
    ) THEN
        SET p_message = 'Book is already in your wishlist';
    ELSE
        INSERT INTO Wishlist (user_id, book_id)
        VALUES (p_user_id, p_book_id);
        SET p_message = 'Book added to your wishlist';
    END IF;
END $$
DELIMITER ;

-- 3. Get Wishlist Stored Procedure
DELIMITER $$
CREATE PROCEDURE GetWishlist(
    IN p_user_id INT
)
BEGIN
    SELECT
        w.wishlist_id,
        b.book_id,
        b.title,
        b.author,
        b.price,
        b.image_url,
        b.status,
        b.stock_quantity,
        c.category_name
    FROM Wishlist w
    INNER JOIN Books b ON w.book_id = b.book_id
    INNER JOIN Categories c ON b.category_id = c.category_id
    WHERE w.user_id = p_user_id
    ORDER BY w.created_at DESC;
END $$
DELIMITER ;

-- 4. Remove From Wishlist Stored Procedure
DELIMITER $$
CREATE PROCEDURE RemoveFromWishlist(
    IN p_wishlist_id INT,
    OUT p_message VARCHAR(100)
)
BEGIN
    DELETE FROM Wishlist WHERE wishlist_id = p_wishlist_id;
    SET p_message = 'Book removed from wishlist';
END $$
DELIMITER ;