import { Page6 } from '@vault/common/interfaces/v2/pageTypes'
import query from '../../../../../db/database'

const linkSQL = `select link.clanID as clanid, coalesce(p1.name, '') as name
from v2Page6ClanLink link
join clans c on c.id = link.clanID
left join lateral (
    select cp1.name
    from clanPages cp
    join clanPage1 cp1 on cp1.pageID = cp.id
    where cp.clanID = link.clanID
      and cp.pageTypeID = 1
    order by cp.index
    limit 1
) p1 on true
where link.pageID = $1`

export default async function assemblePageType6(pageID: number): Promise<Page6 | null> {
    const rows = await query(linkSQL, pageID)
    const row = rows[0]
    if (!row) {
        return null
    }
    const clanID = Number(row.clanid)
    if (!Number.isFinite(clanID) || clanID <= 0) {
        return null
    }
    return {
        type: 6,
        pageID,
        clanID,
        name: typeof row.name === 'string' ? row.name : ''
    }
}
