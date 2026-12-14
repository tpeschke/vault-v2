import { SafehouseHomeInfo } from '@vault/common/interfaces/safehouse/safehouse'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

export default async function listSafehouses(request: Request, response: Response) {
    const userID = request.user?.id
    if (!userID) {
        checkForContentTypeBeforeSending(response, [])
        return
    }

    const houses = await query(`select id from safehouses where userID = $1 order by id`, userID)
    const names = await query(
        `select p.safehouseID as safehouseid, p1.name
        from safehousePages p
        left join safehousePage1 p1 on p1.pageID = p.id
        where p.pageTypeID = 1
        and p.safehouseID in (select id from safehouses where userID = $1)
        order by p.safehouseID, p.index`,
        userID
    )

    const byHouse = new Map<number, string[]>()
    for (const row of names) {
        const id = Number(row.safehouseid)
        const list = byHouse.get(id) ?? []
        list.push(typeof row.name === 'string' ? row.name : '')
        byHouse.set(id, list)
    }

    const linkedRows = await query(
        `select link.safehouseID as safehouseid, coalesce(gi.name, '') as name, p.index as pageindex
        from v2Page5SafehouseLink link
        join v2CharacterPages p on p.id = link.pageID
        left join lateral (
            select gi2.name
            from v2CharacterPages p1
            join v2GeneralInfo gi2 on gi2.pageID = p1.id
            where p1.characterID = p.characterID
              and p1.pageTypeID = 1
            order by p1.index
            limit 1
        ) gi on true
        where link.safehouseID in (select id from safehouses where userID = $1)
        order by link.safehouseID, p.index`,
        userID
    )
    const linkedByHouse = new Map<number, string[]>()
    for (const row of linkedRows) {
        const id = Number(row.safehouseid)
        const list = linkedByHouse.get(id) ?? []
        list.push(typeof row.name === 'string' ? row.name : '')
        linkedByHouse.set(id, list)
    }

    const body: SafehouseHomeInfo[] = houses.map((row: { id: number | string }) => {
        const id = Number(row.id)
        const pageNames = byHouse.get(id) ?? []
        const first = pageNames[0]
        const name = first && first.trim() ? first : 'New Safehouse'
        return {
            id,
            name,
            otherPageType1Names: pageNames.slice(1),
            linkedCharacterNames: linkedByHouse.get(id) ?? []
        }
    })

    checkForContentTypeBeforeSending(response, body)
}
