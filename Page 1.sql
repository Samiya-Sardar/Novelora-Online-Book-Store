create database Novelora;
use Novelora;

create table users (
					user_id int  primary key auto_increment,
                    user_name varchar(100) not null unique,
                    full_name varchar(200) not null ,
                    email_id varchar(500) not null unique,
                    role enum('Admin','User') default 'User',
                    created_at timestamp default current_timestamp);

insert into users(user_name,full_name,email_id,role) values( 'Sami16','Samiya Sardar','Samiya@gmail.com', 'Admin');
insert into users(user_name,full_name,email_id,role) values( 'Raashi36','Raashi Shetty','Shetty@gmail.com', 'User');
select * from users;


alter table users
add column password varchar(100) not null after email_id;

update users
set password='rrr111' where user_id=2;

DELIMITER $$

CREATE PROCEDURE LoginUser
(
    IN p_username VARCHAR(250),
    IN p_password VARCHAR(250),

    OUT p_out_userid INT,
    OUT p_out_username VARCHAR(250),
    OUT p_out_role VARCHAR(50),
    OUT p_emailid varchar(300),
    OUT p_name varchar(300),
    OUT p_message VARCHAR(100)
)
BEGIN

    IF EXISTS (
        SELECT *
        FROM users
        WHERE user_name = p_username
          AND password = p_password
    )
    THEN

        SELECT
            user_id,
            user_name,
            full_name,
            email_id,
            role
        INTO
            p_out_userid,
            p_out_username,
            p_name,
            p_emailid,
            p_out_role
        FROM users
        WHERE user_name = p_username
          AND password = p_password;

        SET p_message = 'SUCCESS';

    ELSE

        SET p_out_userid = NULL;
        SET p_out_username = NULL;
        SET p_out_role = NULL;
        SET p_message = 'Invalid Username or Password';

    END IF;

END $$

DELIMITER ;



Call LoginUser('Sami16','sami1666',@a,@b,@c,@d);
select @a,@b,@c,@d;

drop procedure LoginUser;

delimiter $$
create procedure RegisterUser(IN p_username varchar(200), IN p_fullname varchar(200), In p_emailid varchar(500),
 IN p_password varchar(100),OUT p_message varchar(400))
begin
if exists(
select * from users 
where p_username=user_name or p_emailid=email_id)
then
set p_message= 'Username or Email already exists';
else
insert into users(user_name,full_name,email_id,password,role) values (p_username,p_fullname,p_emailid,p_password,'User');
set p_message= 'Registration Successfull!!' ;
end if;
end $$
delimiter ;


drop procedure RegisterUser;
call RegisterUser('MayWay','Maya Singh','ms@gmail.com','mss222',@msg);
select * from users;

delete from users where user_id=12;

delete from users where user_id=7;
select @msg;

delimiter $$
create procedure AddUser(
IN p_full_name varchar(200),
IN p_username varchar(200),
IN p_emailid varchar(500),
IN p_role varchar(100),
IN p_password varchar(200),
OUT p_message varchar(300))
begin
if exists(
select * from users 
where user_name=p_username
)
then 
set p_message="Username already exists";
elseif exists(
select * from users
where email_id=p_emailid)
then
set p_message="Email ID  already exists";
else
insert into users( user_name,full_name,email_id,password,role) values (p_username,p_full_name,p_emailid,p_password,p_role);
set p_message="New User Added Successfully";
end if;
end $$;
delimiter ;

call AddUser('Doris Edwards','Dora12','Doris@gmail.com','Admin','12233',@msg);
select @msg;
select *  from users;

delimiter $$
create procedure DeleteUser(IN p_userid int,OUT p_message varchar(200))
begin
if exists(
select * from users 
where user_id=p_userid
)
then
delete from users where user_id=p_userid;
set p_message='User deleted successfully!';
else
set p_message='User not found';
end if;
end $$
delimiter ;

call DeleteUser(15,@msg);
select @msg;

delimiter $$
create procedure UpdateUserRole(IN p_userid int,IN p_user_role varchar(100), OUT p_message varchar(100))
begin

if exists(
select * from users where user_id=p_userid
)
then
update users
set role=p_user_role
where user_id=p_userid;

set p_message='User Role changed successfully!';
else
set p_message='Failed to change role';
end if;
end $$
delimiter ;

Call UpdateUserRole(6,'Admin',@msg);
select @msg;







