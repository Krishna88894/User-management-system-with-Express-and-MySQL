create table user(
    id varchar(50) primary key,
    username varchar(50) unique,         
    email varchar(100) unique not null,
    password varchar(50) not null
);
insert into user(id, username, email, password)
values
('100', 'johan_doe', 'johna_doe@example.com', 'password12ss3'),
('201', 'janse_smith', 'janae_smith@example.com', 'password45226');
-- & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p