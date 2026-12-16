create table
    v2Page6ClanLink (
        id serial primary key,
        pageID integer unique,
        clanID integer not null references clans (id) on delete cascade
    );
