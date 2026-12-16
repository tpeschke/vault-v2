import { ClanHomeInfo, CLAN_DEFAULT_NAME } from '@vault/common/interfaces/clan/clan'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

export default async function listClans(request: Request, response: Response) {
    const userID = request.user?.id
    if (!userID) {
        checkForContentTypeBeforeSending(response, [])
        return
    }

    const clans = await query(`select id from clans where userID = $1 order by id`, userID)
    const names = await query(
        `select p.clanID as clanid, p1.name
        from clanPages p
        left join clanPage1 p1 on p1.pageID = p.id
        where p.pageTypeID = 1
        and p.clanID in (select id from clans where userID = $1)
        order by p.clanID, p.index`,
        userID
    )

    const byClan = new Map<number, string[]>()
    for (const row of names) {
        const id = Number(row.clanid)
        const list = byClan.get(id) ?? []
        list.push(typeof row.name === 'string' ? row.name : '')
        byClan.set(id, list)
    }

    const body: ClanHomeInfo[] = clans.map((row: { id: number | string }) => {
        const id = Number(row.id)
        const pageNames = byClan.get(id) ?? []
        const first = pageNames[0]
        const name = first && first.trim() ? first : CLAN_DEFAULT_NAME
        return {
            id,
            name,
            otherPageType1Names: pageNames.slice(1),
            linkedCharacterNames: []
        }
    })

    checkForContentTypeBeforeSending(response, body)
}
