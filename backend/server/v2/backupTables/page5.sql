create table
    v2Page5SafehouseLink (
        id serial primary key,
        pageID integer unique,
        safehouseID integer not null references safehouses (id) on delete cascade
    );
