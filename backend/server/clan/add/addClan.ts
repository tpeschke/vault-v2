import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

function insertedID(rows: { id?: number | string }[]): number {
    const value = Number(rows[0]?.id)
    return Number.isFinite(value) && value > 0 ? value : 0
}

async function removePartial(clanID: number) {
    await query(`delete from clanPage2 where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1Gifts where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1Kith where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1Kin where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPage1 where pageID in (select id from clanPages where clanID = $1)`, clanID)
    await query(`delete from clanPages where clanID = $1`, clanID)
    await query(`delete from clans where id = $1`, clanID)
}

export default async function addClan(request: Request, response: Response) {
    const userID = request.user?.id

    if (!userID) {
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'You must be logged in to add a Clan' })
        return
    }

    const clanID = insertedID(await query(`insert into clans (userID) values ($1) returning id`, userID))
    if (!(clanID > 0)) {
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
        return
    }

    const pageID = insertedID(await query(
        `insert into clanPages (clanID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [clanID, 0, 1]
    ))
    if (!(pageID > 0)) {
        await removePartial(clanID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
        return
    }

    const page1 = await query(`insert into clanPage1 (pageID) values ($1) returning pageID`, pageID)
    if (!(Number(page1[0]?.pageid) > 0)) {
        await removePartial(clanID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
        return
    }

    const notesPageID = insertedID(await query(
        `insert into clanPages (clanID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [clanID, 1, 2]
    ))
    if (!(notesPageID > 0)) {
        await removePartial(clanID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
        return
    }

    const page2 = await query(`insert into clanPage2 (pageID) values ($1) returning pageID`, notesPageID)
    if (!(Number(page2[0]?.pageid) > 0)) {
        await removePartial(clanID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
        return
    }

    checkForContentTypeBeforeSending(response, clanID)
}
