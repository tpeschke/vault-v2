import {
    SAFEHOUSE_FUNCTION_TEXT_MAX,
    isSafehouseHealingCell,
    isSafehouseStressHealingCell,
    SafehouseFieldAttribute,
    SafehouseFunctionInsertValue,
    SafehouseNumber,
    isSafehouseNumber,
    isSection
} from '@vault/common/interfaces/safehouse/safehouse'
import { NOTES_NAME_MAX, NOTES_NAME_TOO_LONG, NOTES_STROKE_UNREADABLE } from '@vault/common/interfaces/v2/page4/notesScene'
import { TEXTAREA_DEFAULT_MAX, textareaCharCount } from '@vault/common/textareaLimits'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response } from '../../interfaces/apiInterfaces'
import { SafehouseRequest } from '../view/viewSafehouse'
import saveSafehouseNotesScene, { saveSafehouseNotesName } from './saveSafehouseNotesScene'

const attributes: SafehouseFieldAttribute[] = [
    'safehouseFunctionName',
    'safehouseFunctionRank',
    'safehouseFunctionR',
    'safehouseFunctionSpace',
    'safehouseFunctionNotes',
    'safehouseFunctionInsert',
    'safehouseFunctionDelete',
    'safehouseWealth',
    'safehouseSpaceLimit',
    'safehouseWear',
    'safehouseNpcs',
    'safehouseResources',
    'safehouseHealingRow',
    'safehouseStressHealingRow',
    'safehouseItemTreasury',
    'safehouseStressResourceInsert',
    'safehouseStressResourceValue',
    'safehouseStressResourceDelete',
    'safehouseIncomeSource',
    'safehouseIncomeAmount',
    'safehouseIncomeLastAccounting',
    'safehouseIncomeInsert',
    'safehouseIncomeDelete',
    'safehouseNotesScene',
    'safehouseNotesName'
]

interface FieldRequest extends SafehouseRequest {
    body: {
        pageID?: unknown,
        attribute?: unknown,
        value?: unknown,
        index?: unknown,
        name?: unknown,
        scene?: unknown
    }
}

function isAttribute(value: unknown): value is SafehouseFieldAttribute {
    return typeof value === 'string' && attributes.includes(value as SafehouseFieldAttribute)
}

function refuse(response: Response, message: string) {
    checkForContentTypeBeforeSending(response, { success: false, message })
}

function sqlNumber(value: SafehouseNumber): number | null {
    return value === '' ? null : Math.trunc(value)
}

async function pageIsOwned(safehouseID: number, pageID: number, userID: number | undefined, pageTypeID: number): Promise<boolean> {
    if (!userID || !(pageID > 0)) {
        return false
    }
    const rows = await query(
        `select s.userID as userid
        from safehouses s
        join safehousePages p on p.safehouseID = s.id
        where s.id = $1 and p.id = $2 and p.pageTypeID = $3`,
        [safehouseID, pageID, pageTypeID]
    )
    return !!userID && Number(rows[0]?.userid) === userID
}

async function incomeRowID(safehouseID: number, pageID: number, rowID: number): Promise<boolean> {
    const rows = await query(
        `select f.id
        from safehousePage2Income f
        join safehousePages p on p.id = f.pageID
        where f.id = $1 and f.pageID = $2 and p.safehouseID = $3 and p.pageTypeID = 2`,
        [rowID, pageID, safehouseID]
    )
    return Number(rows[0]?.id) > 0
}

async function stressResourceRowID(safehouseID: number, pageID: number, rowID: number): Promise<boolean> {
    const rows = await query(
        `select f.id
        from safehousePage3Resources f
        join safehousePages p on p.id = f.pageID
        where f.id = $1 and f.pageID = $2 and p.safehouseID = $3 and p.pageTypeID = 3`,
        [rowID, pageID, safehouseID]
    )
    return Number(rows[0]?.id) > 0
}

function readIncomeInsert(value: unknown): { source: string, amount: string, lastAccounting: string } | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return null
    }
    const row = value as Record<string, unknown>
    if (typeof row.source !== 'string' || typeof row.amount !== 'string' || typeof row.lastAccounting !== 'string') {
        return null
    }
    if (row.source.length > SAFEHOUSE_FUNCTION_TEXT_MAX
        || row.amount.length > SAFEHOUSE_FUNCTION_TEXT_MAX
        || row.lastAccounting.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
        return null
    }
    return {
        source: row.source,
        amount: row.amount,
        lastAccounting: row.lastAccounting
    }
}

function incomeTooLong(value: unknown): boolean {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return false
    }
    const row = value as Record<string, unknown>
    return (typeof row.source === 'string' && row.source.length > SAFEHOUSE_FUNCTION_TEXT_MAX)
        || (typeof row.amount === 'string' && row.amount.length > SAFEHOUSE_FUNCTION_TEXT_MAX)
        || (typeof row.lastAccounting === 'string' && row.lastAccounting.length > SAFEHOUSE_FUNCTION_TEXT_MAX)
}

async function functionRowID(safehouseID: number, pageID: number, rowID: number): Promise<boolean> {
    const rows = await query(
        `select f.id
        from safehousePage1Functions f
        join safehousePages p on p.id = f.pageID
        where f.id = $1 and f.pageID = $2 and p.safehouseID = $3`,
        [rowID, pageID, safehouseID]
    )
    return Number(rows[0]?.id) > 0
}

function cellID(value: unknown): number {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return 0
    }
    const id = (value as { id?: unknown }).id
    return typeof id === 'number' && id > 0 ? id : 0
}

function readInsert(value: unknown): SafehouseFunctionInsertValue | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return null
    }
    const row = value as Record<string, unknown>
    if (!isSection(row.section) || typeof row.name !== 'string' || typeof row.notes !== 'string' || typeof row.r !== 'boolean') {
        return null
    }
    if (row.name.length > SAFEHOUSE_FUNCTION_TEXT_MAX || row.notes.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
        return null
    }
    if (!isSafehouseNumber(row.rank) || !isSafehouseNumber(row.space)) {
        return null
    }
    return {
        section: row.section,
        name: row.name,
        rank: row.rank,
        r: row.r,
        space: row.space,
        notes: row.notes
    }
}

async function ownsSafehouse(safehouseID: number, userID: number | undefined): Promise<boolean> {
    if (!userID) {
        return false
    }
    const rows = await query(`select userID as userid from safehouses where id = $1`, safehouseID)
    return Number(rows[0]?.userid) === userID
}

export async function editSafehouseField(request: FieldRequest, response: Response) {
    const safehouseID = +request.params.safehouseID
    if (isNaN(safehouseID)) {
        refuse(response, 'Bad ID')
        return
    }
    const pageID = request.body?.pageID
    const attribute = request.body?.attribute
    const value = request.body?.value
    if (attribute === 'safehouseNotesScene') {
        if (typeof pageID !== 'number' || !Number.isFinite(pageID) || !isAttribute(attribute)) {
            refuse(response, 'Invalid field')
            return
        }
        if (!await ownsSafehouse(safehouseID, request.user?.id)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        if (typeof value !== 'string') {
            refuse(response, NOTES_STROKE_UNREADABLE)
            return
        }
        const written = await saveSafehouseNotesScene(safehouseID, pageID, value, request.body.index, request.body.name)
        if (!written.ok) {
            refuse(response, written.message)
            return
        }
        checkForContentTypeBeforeSending(response, written.pageID
            ? { success: true, pageID: written.pageID }
            : { success: true })
        return
    }
    if (attribute === 'safehouseNotesName') {
        if (typeof pageID !== 'number' || !Number.isFinite(pageID) || !isAttribute(attribute)) {
            refuse(response, 'Invalid field')
            return
        }
        if (!await ownsSafehouse(safehouseID, request.user?.id)) {
            refuse(response, "You Don't Own This Safehouse")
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
        const written = await saveSafehouseNotesName(safehouseID, pageID, value, request.body.index, scene)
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
    if (attribute === 'safehouseHealingRow' || attribute === 'safehouseStressHealingRow') {
        const pageTypeID = attribute === 'safehouseHealingRow' ? 2 : 3
        const table = attribute === 'safehouseHealingRow' ? 'safehousePage2Healing' : 'safehousePage3Healing'
        const isLegalCell = attribute === 'safehouseHealingRow' ? isSafehouseHealingCell : isSafehouseStressHealingCell
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, pageTypeID)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            refuse(response, 'Invalid field')
            return
        }
        const slot = value as Record<string, unknown>
        if (typeof slot.index !== 'number' || typeof slot.column !== 'number' || !isLegalCell(slot.index, slot.column) || typeof slot.value !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (slot.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        if (slot.value === '') {
            await query(
                `delete from ${table} where pageID = $1 and index = $2 and chartColumn = $3`,
                [pageID, slot.index, slot.column]
            )
            await query(`delete from ${table} where pageID = $1 and chartColumn is null`, pageID)
            checkForContentTypeBeforeSending(response, { success: true })
            return
        }
        const updated = await query(
            `update ${table} set value = $1 where pageID = $2 and index = $3 and chartColumn = $4 returning id`,
            [slot.value, pageID, slot.index, slot.column]
        )
        const existingID = Number(updated[0]?.id)
        if (existingID > 0) {
            await query(`delete from ${table} where pageID = $1 and chartColumn is null`, pageID)
            checkForContentTypeBeforeSending(response, { success: true, id: existingID })
            return
        }
        const inserted = await query(
            `insert into ${table} (pageID, value, index, chartColumn) values ($1, $2, $3, $4) returning id`,
            [pageID, slot.value, slot.index, slot.column]
        )
        const id = Number(inserted[0]?.id)
        if (!(id > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        await query(`delete from ${table} where pageID = $1 and chartColumn is null`, pageID)
        checkForContentTypeBeforeSending(response, { success: true, id })
        return
    }

    if (attribute === 'safehouseIncomeInsert') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 2)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        const row = readIncomeInsert(value)
        if (!row) {
            refuse(response, incomeTooLong(value) ? 'Text is too long' : 'Invalid field')
            return
        }
        const inserted = await query(
            `insert into safehousePage2Income (pageID, source, amount, lastAccounting, index)
            values (
                $1, $2, $3, $4,
                (select coalesce(max(index), -1) + 1 from safehousePage2Income where pageID = $1)
            ) returning id`,
            [pageID, row.source, row.amount, row.lastAccounting]
        )
        const id = Number(inserted[0]?.id)
        if (!(id > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true, id })
        return
    }

    if (attribute === 'safehouseIncomeDelete') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 2)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        const id = cellID(value)
        if (!(id > 0) || !await incomeRowID(safehouseID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        await query(`delete from safehousePage2Income where id = $1 and pageID = $2`, [id, pageID])
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseIncomeSource' || attribute === 'safehouseIncomeAmount' || attribute === 'safehouseIncomeLastAccounting') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 2)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        const id = cellID(value)
        if (!(id > 0) || !value || typeof value !== 'object' || !await incomeRowID(safehouseID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        const cell = value as Record<string, unknown>
        const text = attribute === 'safehouseIncomeSource'
            ? cell.source
            : attribute === 'safehouseIncomeAmount'
                ? cell.amount
                : cell.lastAccounting
        if (typeof text !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (text.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const column = attribute === 'safehouseIncomeSource'
            ? 'source'
            : attribute === 'safehouseIncomeAmount'
                ? 'amount'
                : 'lastAccounting'
        const rows = await query(
            `update safehousePage2Income set ${column} = $1 where id = $2 and pageID = $3 returning id`,
            [text, id, pageID]
        )
        if (!(Number(rows[0]?.id) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseNpcs' || attribute === 'safehouseResources') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 2)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        if (typeof value !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (textareaCharCount(value) > TEXTAREA_DEFAULT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const column = attribute === 'safehouseNpcs' ? 'npcs' : 'resources'
        const rows = await query(
            `update safehousePage2 set ${column} = $1 where pageID = $2 returning pageID`,
            [value, pageID]
        )
        if (!(Number(rows[0]?.pageid) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseItemTreasury') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 3)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        if (typeof value !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (textareaCharCount(value) > TEXTAREA_DEFAULT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const rows = await query(
            `update safehousePage3 set itemTreasury = $1 where pageID = $2 returning pageID`,
            [value, pageID]
        )
        if (!(Number(rows[0]?.pageid) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseStressResourceInsert') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 3)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            refuse(response, 'Invalid field')
            return
        }
        const text = (value as Record<string, unknown>).value
        if (typeof text !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (text.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        if (text === '') {
            refuse(response, 'Invalid field')
            return
        }
        const inserted = await query(
            `insert into safehousePage3Resources (pageID, value, index)
            values (
                $1, $2,
                (select coalesce(max(index), -1) + 1 from safehousePage3Resources where pageID = $1)
            ) returning id`,
            [pageID, text]
        )
        const id = Number(inserted[0]?.id)
        if (!(id > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true, id })
        return
    }

    if (attribute === 'safehouseStressResourceDelete') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 3)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        const id = cellID(value)
        if (!(id > 0) || !await stressResourceRowID(safehouseID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        await query(`delete from safehousePage3Resources where id = $1 and pageID = $2`, [id, pageID])
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseStressResourceValue') {
        if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 3)) {
            refuse(response, "You Don't Own This Safehouse")
            return
        }
        const id = cellID(value)
        if (!(id > 0) || !value || typeof value !== 'object' || !await stressResourceRowID(safehouseID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        const text = (value as Record<string, unknown>).value
        if (typeof text !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (text.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const rows = await query(
            `update safehousePage3Resources set value = $1 where id = $2 and pageID = $3 returning id`,
            [text, id, pageID]
        )
        if (!(Number(rows[0]?.id) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (!await pageIsOwned(safehouseID, pageID, request.user?.id, 1)) {
        refuse(response, "You Don't Own This Safehouse")
        return
    }

    if (attribute === 'safehouseFunctionInsert') {
        const row = readInsert(value)
        if (!row) {
            refuse(response, typeof (value as { name?: unknown } | null)?.name === 'string'
                && ((value as { name: string }).name.length > SAFEHOUSE_FUNCTION_TEXT_MAX
                    || (typeof (value as { notes?: unknown }).notes === 'string' && (value as { notes: string }).notes.length > SAFEHOUSE_FUNCTION_TEXT_MAX))
                ? 'Text is too long'
                : 'Invalid field')
            return
        }
        const inserted = await query(
            `insert into safehousePage1Functions (pageID, section, name, rank, r, space, notes, index)
            values (
                $1, $2, $3, $4, $5, $6, $7,
                (select coalesce(max(index), -1) + 1 from safehousePage1Functions where pageID = $1 and section = $8)
            ) returning id`,
            [pageID, row.section, row.name, sqlNumber(row.rank), row.r, sqlNumber(row.space), row.notes, row.section]
        )
        const id = Number(inserted[0]?.id)
        if (!(id > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true, id })
        return
    }

    if (attribute === 'safehouseFunctionDelete') {
        const id = cellID(value)
        if (!(id > 0) || !await functionRowID(safehouseID, pageID, id)) {
            refuse(response, 'Invalid field')
            return
        }
        await query(`delete from safehousePage1Functions where id = $1 and pageID = $2`, [id, pageID])
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseWealth' || attribute === 'safehouseSpaceLimit' || attribute === 'safehouseWear') {
        if (!isSafehouseNumber(value)) {
            refuse(response, 'Invalid field')
            return
        }
        const column = attribute === 'safehouseWealth' ? 'wealth' : attribute === 'safehouseSpaceLimit' ? 'spaceLimit' : 'wear'
        const rows = await query(
            `update safehousePage1 set ${column} = $1 where pageID = $2 returning pageID`,
            [sqlNumber(value), pageID]
        )
        if (!(Number(rows[0]?.pageid) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    const id = cellID(value)
    if (!(id > 0) || !value || typeof value !== 'object' || !await functionRowID(safehouseID, pageID, id)) {
        refuse(response, 'Invalid field')
        return
    }
    const cell = value as Record<string, unknown>

    if (attribute === 'safehouseFunctionName' || attribute === 'safehouseFunctionNotes') {
        const text = attribute === 'safehouseFunctionName' ? cell.name : cell.notes
        if (typeof text !== 'string') {
            refuse(response, 'Invalid field')
            return
        }
        if (text.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            refuse(response, 'Text is too long')
            return
        }
        const column = attribute === 'safehouseFunctionName' ? 'name' : 'notes'
        const rows = await query(
            `update safehousePage1Functions set ${column} = $1 where id = $2 and pageID = $3 returning id`,
            [text, id, pageID]
        )
        if (!(Number(rows[0]?.id) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseFunctionRank' || attribute === 'safehouseFunctionSpace') {
        const numeric = attribute === 'safehouseFunctionRank' ? cell.rank : cell.space
        if (!isSafehouseNumber(numeric)) {
            refuse(response, 'Invalid field')
            return
        }
        const column = attribute === 'safehouseFunctionRank' ? 'rank' : 'space'
        const rows = await query(
            `update safehousePage1Functions set ${column} = $1 where id = $2 and pageID = $3 returning id`,
            [sqlNumber(numeric), id, pageID]
        )
        if (!(Number(rows[0]?.id) > 0)) {
            refuse(response, 'Invalid field')
            return
        }
        checkForContentTypeBeforeSending(response, { success: true })
        return
    }

    if (attribute === 'safehouseFunctionR') {
        if (typeof cell.r !== 'boolean') {
            refuse(response, 'Invalid field')
            return
        }
        const rows = await query(
            `update safehousePage1Functions set r = $1 where id = $2 and pageID = $3 returning id`,
            [cell.r, id, pageID]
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
