import query from "../../../db/database";

const allUsersCharacters = `select o.characterID as id, name, ancestry, class, subclass, level,
  coalesce((
    select array_agg(gi2.name order by p3.index)
    from v2CharacterPages p3
    join v2GeneralInfo gi2 on gi2.pageID = p3.id
    where p3.characterID = p.characterID
      and p3.pageTypeID = 1
      and p3.id <> p.id
  ), '{}') as "otherPageType1Names",
  coalesce((
    select array_agg(coalesce(sh.name, '') order by p5.index)
    from v2CharacterPages p5
    join v2Page5SafehouseLink link on link.pageID = p5.id
    left join lateral (
      select sp1.name
      from safehousePages sp
      join safehousePage1 sp1 on sp1.pageID = sp.id
      where sp.safehouseID = link.safehouseID
        and sp.pageTypeID = 1
      order by sp.index
      limit 1
    ) sh on true
    where p5.characterID = p.characterID
      and p5.pageTypeID = 5
  ), '{}') as "linkedSafehouseNames",
  (
    select coalesce(cl.name, '')
    from v2CharacterPages p6
    join v2Page6ClanLink link6 on link6.pageID = p6.id
    left join lateral (
      select cp1.name
      from clanPages cp
      join clanPage1 cp1 on cp1.pageID = cp.id
      where cp.clanID = link6.clanID
        and cp.pageTypeID = 1
      order by cp.index
      limit 1
    ) cl on true
    where p6.characterID = p.characterID
      and p6.pageTypeID = 6
    order by p6.index
    limit 1
  ) as "linkedClanName"
from v2GeneralInfo gi
join v2CharacterPages p on p.id = gi.pageID
join v2CharacterOwner o on o.characterID = p.characterID
where ownerID = $1
  and p.pageTypeID = 1
  and p.index = (
    select min(p2.index) from v2CharacterPages p2
    where p2.characterID = p.characterID and p2.pageTypeID = 1
  )
order by name`

export default async function getV2Characters(userID: number) {
    return query(allUsersCharacters, userID)
}