import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

interface DeleteRequest extends Request {
    params: {
        clanID: string
    }
}

export async function deleteClan(request: DeleteRequest, response: Response) {
    const clanID = +request.params.clanID
    const rows = await query(`select userID as userid from clans where id = $1`, clanID)
    const ownerID = rows[0]?.userid

    if (!(Number.isFinite(clanID) && request.user?.id && Number(ownerID) === request.user.id)) {
        checkForContentTypeBeforeSending(response, { message: "You Don't Own This Clan" })
        return
    }

    await query(`delete from v2CharacterPages where id in (select pageID from v2Page6ClanLink where clanID = $1)`, clanID)
    await query(`delete from v2Page6ClanLink where clanID = $1`, clanID)
    await query(`delete from clanPage2 where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1Gifts where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1Kith where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1Kin where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1 where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPages where clanID = $1`, clanID)
    await query(`delete from clans where id = $1`, clanID)
    checkForContentTypeBeforeSending(response, { message: 'Deleted' })
}
