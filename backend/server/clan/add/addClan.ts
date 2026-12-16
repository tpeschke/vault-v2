import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import { queryStrict } from '../../db/database'
import { ensureClanTables } from '../../db/ensureSchema'
import { Response, Request } from '../../interfaces/apiInterfaces'

function insertedID(rows: { id?: number | string }[]): number {
    const value = Number(rows[0]?.id)
    return Number.isFinite(value) && value > 0 ? value : 0
}

function pgMessage(error: unknown) {
    if (error && typeof error === 'object' && typeof (error as { message?: unknown }).message === 'string') {
        return (error as { message: string }).message
    }
    return 'Could not add a Clan'
}

async function removePartial(clanID: number) {
    await queryStrict(`delete from clanPage2 where pageID in (select id from clanPages where clanID = $1)`, clanID).catch(() => [])
    await queryStrict(`delete from clanPage1Gifts where pageID in (select id from clanPages where clanID = $1)`, clanID).catch(() => [])
    await queryStrict(`delete from clanPage1Kith where pageID in (select id from clanPages where clanID = $1)`, clanID).catch(() => [])
    await queryStrict(`delete from clanPage1Kin where pageID in (select id from clanPages where clanID = $1)`, clanID).catch(() => [])
    await queryStrict(`delete from clanPage1 where pageID in (select id from clanPages where clanID = $1)`, clanID).catch(() => [])
    await queryStrict(`delete from clanPages where clanID = $1`, clanID).catch(() => [])
    await queryStrict(`delete from clans where id = $1`, clanID).catch(() => [])
}

export default async function addClan(request: Request, response: Response) {
    const userID = request.user?.id

    if (!userID) {
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'You must be logged in to add a Clan' })
        return
    }

    try {
        await ensureClanTables()
    } catch (error) {
        checkForContentTypeBeforeSending(response, { color: 'red', message: pgMessage(error) })
        return
    }

    let clanID = 0
    try {
        clanID = insertedID(await queryStrict(`insert into clans (userID) values ($1) returning id`, userID))
        if (!(clanID > 0)) {
            checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
            return
        }

        const pageID = insertedID(await queryStrict(
            `insert into clanPages (clanID, index, pageTypeID) values ($1, $2, $3) returning id`,
            [clanID, 0, 1]
        ))
        if (!(pageID > 0)) {
            await removePartial(clanID)
            checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
            return
        }

        const page1 = await queryStrict(`insert into clanPage1 (pageID) values ($1) returning pageID`, pageID)
        if (!(Number(page1[0]?.pageid) > 0)) {
            await removePartial(clanID)
            checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
            return
        }

        const notesPageID = insertedID(await queryStrict(
            `insert into clanPages (clanID, index, pageTypeID) values ($1, $2, $3) returning id`,
            [clanID, 1, 2]
        ))
        if (!(notesPageID > 0)) {
            await removePartial(clanID)
            checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
            return
        }

        const page2 = await queryStrict(`insert into clanPage2 (pageID) values ($1) returning pageID`, notesPageID)
        if (!(Number(page2[0]?.pageid) > 0)) {
            await removePartial(clanID)
            checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Clan' })
            return
        }

        checkForContentTypeBeforeSending(response, clanID)
    } catch (error) {
        if (clanID > 0) {
            await removePartial(clanID)
        }
        checkForContentTypeBeforeSending(response, { color: 'red', message: pgMessage(error) })
    }
}
