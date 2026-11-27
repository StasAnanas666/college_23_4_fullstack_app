create database if not exists gamesdb;
use gamesdb;

create table if not exists games(
    id integer primary key auto_increment,
    title varchar(30) not null unique,
    publisher varchar(30) not null,
    genre varchar(30) not null,
    created_at timestamp default current_timestamp()
);

insert into games(title, publisher, genre) 
values
("GTA VI", "Rockstar Games", "Action Adventure"),
("Elden Ring", "Bandai Namco", "Action RPG"),
("TES VI Sentinel", "Bethesda Softworks", "Action RPG");