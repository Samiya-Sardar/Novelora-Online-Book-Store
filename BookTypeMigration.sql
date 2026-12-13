USE Novelora;
SET SQL_SAFE_UPDATES = 0;

-- 1. Create Book_type table
CREATE TABLE IF NOT EXISTS Book_type (
    book_type_id INT PRIMARY KEY AUTO_INCREMENT,
    book_type_name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Seed initial book types
INSERT IGNORE INTO Book_type (book_type_name) VALUES
    ('PaperBack'),
    ('HardBack'),
    ('Limited Edition'),
    ('Sprayed Edges');

-- 3. Add numerical book_type_id column to Books table if not already present
SET @col_book_type_exists = 0;
SELECT COUNT(*) INTO @col_book_type_exists
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'Novelora'
  AND TABLE_NAME = 'books'
  AND COLUMN_NAME = 'book_type_id';

SET @add_col_sql = IF(@col_book_type_exists = 0,
    'ALTER TABLE books ADD COLUMN book_type_id INT NULL AFTER category_id;',
    'SELECT "book_type_id column already exists";');
PREPARE stmt FROM @add_col_sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 4. Default existing books to PaperBack (id = 1) where book_type_id is NULL
UPDATE books
SET book_type_id = (SELECT book_type_id FROM Book_type WHERE book_type_name = 'PaperBack' LIMIT 1)
WHERE book_id > 0 AND book_type_id IS NULL;

-- 5. Add Foreign Key constraint linking books.book_type_id -> Book_type.book_type_id
SET @fk_book_type_exists = 0;
SELECT COUNT(*) INTO @fk_book_type_exists
FROM information_schema.TABLE_CONSTRAINTS
WHERE TABLE_SCHEMA = 'Novelora'
  AND TABLE_NAME = 'books'
  AND CONSTRAINT_NAME = 'fk_books_book_type';

SET @fk_sql = IF(@fk_book_type_exists = 0,
    'ALTER TABLE books ADD CONSTRAINT fk_books_book_type FOREIGN KEY (book_type_id) REFERENCES Book_type(book_type_id);',
    'SELECT "fk_books_book_type already exists";');
PREPARE stmt_fk FROM @fk_sql;
EXECUTE stmt_fk;
DEALLOCATE PREPARE stmt_fk;

SET SQL_SAFE_UPDATES = 1;
