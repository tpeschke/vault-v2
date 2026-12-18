import {
    CLAN_GIFT_CAP,
    CLAN_HEADER_TEXT_MAX,
    CLAN_KIN_CAP,
    CLAN_KITH_CAP,
    CLAN_LIST_TEXT_MAX,
    ClanFieldAttribute
} from '@vault/common/interfaces/clan/clan'
import { NOTES_NAME_MAX, NOTES_NAME_TOO_LONG, NOTES_STROKE_UNREADABLE } from '@vault/common/interfaces/v2/page4/notesScene'
import { textareaCaps, textareaCharCount } from '@vault/common/textareaLimits'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response } from '../../interfaces/apiInterfaces'
import { ClanRequest } from '../view/viewClan'
import saveClanNotesScene, { saveClanNotesName } from './saveClanNotesScene'

const attributes: ClanFieldAttribute[] = [
    'clanCapability',
    'clanGift',
    'clanBecause',
    'clanGiftInsert',
    'clanGiftDelete',
    'clanKithName',
    'clanKithInsert',
    'clanKithDelete',
    'clanKinName',
    'clanKinInsert',
    'clanKinDelete',
    'clanTreasury',
    'clanNotesScene',
    'clanNotesName'
]

interface FieldRequest extends ClanRequest {
    body: {
        pageID?: unknown,
        attribute?: unknown,
        value?: unknown,
        index?: unknown,
        name?: unknown,
        scene?: unknown
    }
}

function isAttribute(value: unknown): value is ClanFieldAttribute {
    return typeof value === 'string' && attributes.includes(value as ClanFieldAttribute)
}

function refuse(response: Response, message: string) {
    checkForContentTypeBeforeSending(response, { success: false, message })
}

function cellID(value: unknown): number {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return 0
    }
    const id = (value as { id?: unknown }).id
    return typeof id === 'number' && id > 0 ? id : 0
}

async function ownsClan(clanID: number, userID: number | undefined): Promise<boolean> {
    if (!userID) {
        return false
    }
    const rows = await query(`select userID as userid from clans where id = $1`, clanID)
    return Number(rows[0]?.userid) === userID
}

async function pageIsOwned(clanID: number, pageID: number, userID: number | undefined, pageTypeID: number): Promise<boolean> {
    if (!userID || !(pageID > 0)) {
        return false
    }
    const rows = await query(
        `select c.userID as userid
        from clans c
        join clanPages p on p.clanID = c.id
        where c.id = $1 and p.id = $2 and p.pageTypeID = $3`,
        [clanID, pageID, pageTypeID]
    )
    return Number(rows[0]?.userid) === userID
}

async function giftRowID(clanID: number, pageID: number, rowID: number): Promise<boolean> {
    const rows = await query(
        `select f.id
        from clanPage1Gifts f
        join clanPages p on p.id = f.pageID
        where f.id = $1 and f.pageID = $2 and p.clanID = $3 and p.pageTypeID = 1`,
        [rowID, pageID, clanID]
    )
    return Number(rows[0]?.id) > 0
}

async function nameRowID(
    table: 'clanPage1Kith' | 'clanPage1Kin',
    clanID: number,
    pageID: number,
    rowID: number
): Promise<boolean> {
    const rows = await query(
        `select f.id
        from ${table} f
        join clanPages p on p.id = f.pageID
        where f.id = $1 and f.pageID = $2 and p.clanID = $3 and p.pageTypeID = 1`,
        [rowID, pageID, clanID]
    )
    return Number(rows[0]?.id) > 0
}

function readGiftInsert(value: unknown): { gift: string, because: string } | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return null
    }
    const row = value as Record<string, unknown>
    if (typeof row.gift !== 'string' || typeof row.because !== 'string') {
        return null
    }
    if (row.gift.length > CLAN_LIST_TEXT_MAX || row.because.length > CLAN_LIST_TEXT_MAX) {
        return null
    }
    return { gift: row.gift, because: row.because }
}

function readNameInsert(value: unknown): string | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return null
    }
    const name = (value as Record<string, unknown>).name
    if (typeof name !== 'string' || name.length > CLAN_LIST_TEXT_MAX) {
        return null
    }
    return name
}

export async function editClanField(request: FieldRequest, response: Response) {
    const clanID = +request.params.clanID
    if (isNaN(clanID)) {
        refuse(response, 'Bad ID')
        return
    }
    const pageID = request.body?.pageID
    const attribute = request.body?.attribute
    const value = request.body?.value

    if (attribute === 'clanNotesScene') {
        if (typeof pageID !== 'number' || !Number.isFinite(pageID) || !isAttribute(attribute)) {
            refuse(response, 'Invalid field')
            return
        }
        if (!await ownsClan(clanID, request.user?.id)) {
            refuse(response, "You Don't Own This Clan")
            return
        }
        if (typeof value !== 'string') {
            refuse(response, NOTES_STROKE_UNREADABLE)
            return
        }
        const written = await saveClanNotesScene(clanID, pageID, value, request.body.index, request.body.name)
        if (!written.ok) {
            refuse(response, written.message)
            return
        }
        checkForContentTypeBeforeSending(response, written.pageID
            ? { success: true, pageID: written.pageID }
            : { success: true })
        return
    }

    if (attribute === 'clanNotesName') {
        if (typeof pageID !== 'number' || !Number.isFinite(pageID) || !isAttribute(attribute)) {
            refuse(response, 'Invalid field')
            return
        }
        if (!await ownsClan(clanID, request.user?.id)) {
            refuse(response, "You Don't Own This Clan")
            return
        }
        if (typeof value !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (value.length > NOTES_NAME_MAX) {
            refuse(response, NOTES_NAME_TOO_LONG)
            return
        }
        const scene = typeof request.body.scene === 'string' ? request.body.scene : ''
        const written = await saveClanNotesName(clanID, pageID, value, request.body.index, scene)
        if (!written.ok) {
            refuse(response, written.message)
            return
        }
        checkForContentTypeBeforeSending(response, written.pageID
            ? { success: true, pageID: written.pageID }
            : { success: true })
        return
    }

    if (typeof pageID !== 'number' || !(pageID > 0) || !isAttribute(attribute)) {
        refuse(response, isAttribute(attribute) ? 'Invalid field' : 'Unknown attribute')
        return
    }

    if (!await pageIsOwned(clanID, pageID, request.user?.id, 1)) {
        refuse(response, "You Don't Own This Clan")
        return
    }

    if (attribute === 'clanCapability') {
        if (typeof value !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (value.length > CLAN_HEADER_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const rows = await query(
            `update clanPage1 set capability = $1 where pageID = $2 returning pageID`,
            [value, pageID]
        )
        if (!(Number(rows[0]?.pageid) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'clanTreasury') {
        if (typeof value !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (textareaCharCount(value) > textareaCaps.clanTreasury) {
            refuse(response, 'Text is too long')
            return
        }
        const rows = await query(
            `update clanPage1 set treasury = $1 where pageID = $2 returning pageID`,
            [value, pageID]
        )
        if (!(Number(rows[0]?.pageid) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'clanGiftInsert') {
        const row = readGiftInsert(value)
        if (!row) {
            const tooLong = !!value && typeof value === 'object' && !Array.isArray(value)
                && (
                    (typeof (value as { gift?: unknown }).gift === 'string'
                        && (value as { gift: string }).gift.length > CLAN_LIST_TEXT_MAX)
                    || (typeof (value as { because?: unknown }).because === 'string'
                        && (value as { because: string }).because.length > CLAN_LIST_TEXT_MAX)
                )
            refuse(response, tooLong ? 'Text is too long' : 'Invalid field')
            return
        }
        const countRows = await query(`select id from clanPage1Gifts where pageID = $1`, pageID)
        if (countRows.length >= CLAN_GIFT_CAP) {
            refuse(response, 'Invalid field')
            return
        }
        const inserted = await query(
            `insert into clanPage1Gifts (pageID, gift, because, index)
            values (
                $1, $2, $3,
                (select coalesce(max(index), -1) + 1 from clanPage1Gifts where pageID = $1)
            ) returning id`,
            [pageID, row.gift, row.because]
        )
        const id = Number(inserted[0]?.id)
        if (!(id > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true, id })
        return
    }

    if (attribute === 'clanGiftDelete') {
        const id = cellID(value)
        if (!(id > 0) || !await giftRowID(clanID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        await query(`delete from clanPage1Gifts where id = $1 and pageID = $2`, [id, pageID])
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'clanGift' || attribute === 'clanBecause') {
        const id = cellID(value)
        if (!(id > 0) || !value || typeof value !== 'object' || !await giftRowID(clanID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        const cell = value as Record<string, unknown>
        const text = attribute === 'clanGift' ? cell.gift : cell.because
        if (typeof text !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (text.length > CLAN_LIST_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const column = attribute === 'clanGift' ? 'gift' : 'because'
        const rows = await query(
            `update clanPage1Gifts set ${column} = $1 where id = $2 and pageID = $3 returning id`,
            [text, id, pageID]
        )
        if (!(Number(rows[0]?.id) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'clanKithInsert' || attribute === 'clanKinInsert') {
        const table = attribute === 'clanKithInsert' ? 'clanPage1Kith' : 'clanPage1Kin'
        const cap = attribute === 'clanKithInsert' ? CLAN_KITH_CAP : CLAN_KIN_CAP
        const name = readNameInsert(value)
        if (name === null) {
            const tooLong = !!value && typeof value === 'object' && !Array.isArray(value)
                && typeof (value as { name?: unknown }).name === 'string'
                && (value as { name: string }).name.length > CLAN_LIST_TEXT_MAX
            refuse(response, tooLong ? 'Text is too long' : 'Invalid field')
            return
        }
        const countRows = await query(`select id from ${table} where pageID = $1`, pageID)
        if (countRows.length >= cap) {
            refuse(response, 'Invalid field')
            return
        }
        const inserted = await query(
            `insert into ${table} (pageID, name, index)
            values (
                $1, $2,
                (select coalesce(max(index), -1) + 1 from ${table} where pageID = $1)
            ) returning id`,
            [pageID, name]
        )
        const id = Number(inserted[0]?.id)
        if (!(id > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true, id })
        return
    }

    if (attribute === 'clanKithDelete' || attribute === 'clanKinDelete') {
        const table = attribute === 'clanKithDelete' ? 'clanPage1Kith' : 'clanPage1Kin'
        const id = cellID(value)
        if (!(id > 0) || !await nameRowID(table, clanID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        await query(`delete from ${table} where id = $1 and pageID = $2`, [id, pageID])
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'clanKithName' || attribute === 'clanKinName') {
        const table = attribute === 'clanKithName' ? 'clanPage1Kith' : 'clanPage1Kin'
        const id = cellID(value)
        if (!(id > 0) || !value || typeof value !== 'object' || !await nameRowID(table, clanID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        const text = (value as Record<string, unknown>).name
        if (typeof text !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (text.length > CLAN_LIST_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const rows = await query(
            `update ${table} set name = $1 where id = $2 and pageID = $3 returning id`,
            [text, id, pageID]
        )
        if (!(Number(rows[0]?.id) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    refuse(response, 'Unknown attribute')
}
