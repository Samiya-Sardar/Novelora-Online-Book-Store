use novelora;

create table Books(
					book_id int primary key auto_increment,
                    title varchar(200) not null,
                    author varchar(200) not null,
                    category_id Int not null,
                    publisher varchar(500) not null,
                    publication_year year not null,
                    language varchar(200)  not null,
                    description text,
                    price decimal(10,2) not null,
                    stock_quantity int not null,
                    image_url varchar(700),
                    status enum('Available','Out Of Stock') not null,
                    created_at timestamp default current_timestamp,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    foreign key (category_id) references Categories(category_id));

create table Categories( 
category_id int primary key auto_increment,
 category_name varchar(200) not null unique ,
 created_at timestamp default current_timestamp ,
 updated_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP);

INSERT INTO Categories(category_name)
VALUES('Fiction'),('Non-Fiction'),('Sci-Fi'),('Romance'),('Rom-Com'),('Thriller'),
('Comedy'),('Mystery'),('Self Help'),('Fantasy'),('Childrens'),('Horror');
select * from categories;

ALTER TABLE Books
MODIFY publication_year INT;

DELIMITER $$

CREATE PROCEDURE AddBook
(
    IN p_title VARCHAR(200),
    IN p_author VARCHAR(200),
    IN p_category_id INT,
    IN p_publisher VARCHAR(500),
    IN p_publication_year INT,
    IN p_language VARCHAR(200),
    IN p_description TEXT,
    IN p_price DECIMAL(10,2),
    IN p_stock_quantity INT,
    IN p_image_url VARCHAR(700),
    OUT p_message VARCHAR(200)
)

BEGIN

    IF EXISTS
    (
        SELECT 1
        FROM Books
        WHERE title = p_title
          AND author = p_author
    )
    THEN

        SET p_message = 'Book already exists';

    ELSE

        INSERT INTO Books
        (
            title,
            author,
            category_id,
            publisher,
            publication_year,
            language,
            description,
            price,
            stock_quantity,
            image_url,
            status
        )
        VALUES
        (
            p_title,
            p_author,
            p_category_id,
            p_publisher,
            p_publication_year,
            p_language,
            p_description,
            p_price,
            p_stock_quantity,
            p_image_url,

            CASE
                WHEN p_stock_quantity > 0 THEN 'Available'
                ELSE 'Out Of Stock'
            END
        );

        SET p_message = 'Book Added Successfully';

    END IF;

END $$

DELIMITER ;



CALL AddBook
(
'Atomic Habits',
'James Clear',
9,
'Random House',
2018,
'English',
'A self-help book about building good habits.',
599.00,
20,
'https://covers.openlibrary.org/b/id/10523338-L.jpg',
@message
);

SELECT @message;
select * from books;
select * from categories;

delimiter $$
create procedure UpdateBook(
IN p_book_id INT,
IN p_title varchar(300),
IN p_author varchar(300),
IN p_publisher varchar(300),
IN p_publishing_year int,
IN p_description text,
IN p_language varchar(100),
IN p_category_id int,
In p_price int,
IN p_stock_quantity int,
IN p_image_url varchar(600),
OUT p_message varchar(300) )
begin
if exists(
select 1 from books where book_id=p_book_id
)
then
update books
set
title=p_title,
author=p_author,
category_id=p_category_id,
publisher=p_publisher,
publication_year=p_publishing_year,
language=p_language,
description=p_description,
price=p_price,
stock_quantity=p_stock_quantity,
image_url=p_image_url,
status =case
when p_stock_quantity > 0 then 'Available' else 'Out Of Stock' end,

updated_at = current_timestamp
where book_id=p_book_id;
set p_message='Book updates successfully';
else 
set p_message='Book failed to update';
end if;
end $$
delimiter ;

select * from books;

DELIMITER $$

CREATE PROCEDURE DeleteBook(
    IN p_book_id INT,
    OUT p_message VARCHAR(200)
)
BEGIN

    IF EXISTS (
        SELECT 1
        FROM books
        WHERE book_id = p_book_id
    )
    THEN

        DELETE FROM books
        WHERE book_id = p_book_id;

        SET p_message = 'Book deleted successfully!';

    ELSE

        SET p_message = 'Book does not exist!';

    END IF;

END $$

DELIMITER ;

select * from books;


                    