create table if not exists clans (
    id serial primary key,
    userID integer not null
);

create table if not exists clanPages (
    id serial primary key,
    clanID integer not null,
    index integer not null,
    pageTypeID integer not null
);

create table if not exists clanPage1 (
    pageID integer primary key,
    name varchar(250) not null default 'New Clan',
    capability varchar(250) not null default '',
    treasury text not null default '',
    sigil text not null default ''
);

create table if not exists clanPage1Gifts (
    id serial primary key,
    pageID integer not null,
    gift varchar(500) not null default '',
    because varchar(500) not null default '',
    index integer not null
);

create table if not exists clanPage1Kith (
    id serial primary key,
    pageID integer not null,
    name varchar(500) not null default '',
    index integer not null
);

create table if not exists clanPage1Kin (
    id serial primary key,
    pageID integer not null,
    name varchar(500) not null default '',
    index integer not null
);

create table if not exists clanPage2 (
    pageID integer primary key,
    scene text not null default '',
    name varchar(500) not null default ''
);
