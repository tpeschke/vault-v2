import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

function insertedID(rows: { id?: number | string }[]): number {
    const value = Number(rows[0]?.id)
    return Number.isFinite(value) && value > 0 ? value : 0
}

async function removePartial(safehouseID: number) {
    await query(`delete from safehousePage1Functions where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage1 where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage2Healing where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage2Income where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage2 where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage3Healing where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage3Resources where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage3 where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePage4 where pageID in (select id from safehousePages where safehouseID = $1)`, safehouseID)
    await query(`delete from safehousePages where safehouseID = $1`, safehouseID)
    await query(`delete from safehouses where id = $1`, safehouseID)
}

export default async function addSafehouse(request: Request, response: Response) {
    const userID = request.user?.id

    if (!userID) {
        checkForContentTypeBeforeSending(response, { color: "red", message: "You must be logged in to add a Safehouse" })
        return
    }

    const safehouseID = insertedID(await query(`insert into safehouses (userID) values ($1) returning id`, userID))
    if (!(safehouseID > 0)) {
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const pageID = insertedID(await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, 0, 1]
    ))
    if (!(pageID > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const page1 = await query(`insert into safehousePage1 (pageID) values ($1) returning pageID`, pageID)
    const storedPageID = Number(page1[0]?.pageid)
    if (!(storedPageID > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const damagePageID = insertedID(await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, 1, 2]
    ))
    if (!(damagePageID > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const page2 = await query(`insert into safehousePage2 (pageID) values ($1) returning pageID`, damagePageID)
    if (!(Number(page2[0]?.pageid) > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const stressPageID = insertedID(await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, 2, 3]
    ))
    if (!(stressPageID > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const page3 = await query(`insert into safehousePage3 (pageID) values ($1) returning pageID`, stressPageID)
    if (!(Number(page3[0]?.pageid) > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const notesPageID = insertedID(await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, 3, 4]
    ))
    if (!(notesPageID > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    const page4 = await query(`insert into safehousePage4 (pageID) values ($1) returning pageID`, notesPageID)
    if (!(Number(page4[0]?.pageid) > 0)) {
        await removePartial(safehouseID)
        checkForContentTypeBeforeSending(response, { color: 'red', message: 'Could not add a Safehouse' })
        return
    }

    checkForContentTypeBeforeSending(response, safehouseID)
}
