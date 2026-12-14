import { Page5 } from '@vault/common/interfaces/v2/pageTypes'
import query from '../../../../../db/database'

const linkSQL = `select link.safehouseID as safehouseid, coalesce(p1.name, '') as name
from v2Page5SafehouseLink link
join safehouses s on s.id = link.safehouseID
left join lateral (
    select sp1.name
    from safehousePages sp
    join safehousePage1 sp1 on sp1.pageID = sp.id
    where sp.safehouseID = link.safehouseID
      and sp.pageTypeID = 1
    order by sp.index
    limit 1
) p1 on true
where link.pageID = $1`

export default async function assemblePageType5(pageID: number): Promise<Page5 | null> {
    const rows = await query(linkSQL, pageID)
    const row = rows[0]
    if (!row) {
        return null
    }
    const safehouseID = Number(row.safehouseid)
    if (!Number.isFinite(safehouseID) || safehouseID <= 0) {
        return null
    }
    return {
        type: 5,
        pageID,
        safehouseID,
        name: typeof row.name === 'string' ? row.name : ''
    }
}
