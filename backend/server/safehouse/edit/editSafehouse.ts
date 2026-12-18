import {
    SAFEHOUSE_FUNCTION_TEXT_MAX,
    SAFEHOUSE_HEADER_TEXT_MAX,
    SAFEHOUSE_HEALING_CELLS,
    SAFEHOUSE_STRESS_HEALING_CELLS,
    SAFEHOUSE_STRESS_RESOURCES_CAP,
    isSafehouseHealingCell,
    isSafehouseStressHealingCell,
    SAFEHOUSE_SECTIONS,
    SAFEHOUSE_SHEET_CAP_MESSAGE,
    SAFEHOUSE_SHEET_MAX,
    SafehouseFunctions,
    SafehouseNumber,
    SafehouseSection,
    emptyFunctions,
    isSafehouseNumber
} from '@vault/common/interfaces/safehouse/safehouse'
import { TEXTAREA_DEFAULT_MAX, textareaCharCount } from '@vault/common/textareaLimits'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response } from '../../interfaces/apiInterfaces'
import { SafehouseRequest, viewSafehouse } from '../view/viewSafehouse'
import { safehouseNotesScenesWithinCap } from './saveSafehouseNotesScene'
import { NOTES_NAME_MAX, NOTES_NAME_TOO_LONG } from '@vault/common/interfaces/v2/page4/notesScene'

interface EditRequest extends SafehouseRequest {
    body: {
        pages?: unknown
    }
}

interface PostedFunction {
    name: string,
    rank: SafehouseNumber,
    r: boolean,
    space: SafehouseNumber,
    notes: string
}

interface PostedIncome {
    id: number,
    source: string,
    amount: string,
    lastAccounting: string
}

interface PostedHealing {
    index: number,
    column: number,
    value: string
}

interface PostedPage2 {
    pageID: number,
    npcs: string,
    resources: string,
    healing: PostedHealing[],
    income: PostedIncome[]
}

interface PostedStressResource {
    id: number,
    value: string
}

interface PostedPage3 {
    pageID: number,
    itemTreasury: string,
    resources: PostedStressResource[],
    healing: PostedHealing[]
}

interface PostedPage4 {
    pageID: number,
    scene: string,
    name: string
}

interface PostedPage1 {
    pageID: number,
    name: string,
    location: string,
    cRankLimit: SafehouseNumber,
    wealth: SafehouseNumber,
    spaceLimit: SafehouseNumber,
    wear: SafehouseNumber,
    functions: Record<SafehouseSection, PostedFunction[]>
}

function sqlNumber(value: SafehouseNumber): number | null {
    return value === '' ? null : Math.trunc(value)
}

function storedHeaderName(name: string): string {
    return name.trim() ? name : 'New Safehouse'
}

function readFunctions(value: unknown): Record<SafehouseSection, PostedFunction[]> | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const source = value as Record<string, unknown>
    const functions = emptyFunctions() as Record<SafehouseSection, PostedFunction[]>
    for (const section of SAFEHOUSE_SECTIONS) {
        const rows = source[section]
        if (rows === undefined) {
            continue
        }
        if (!Array.isArray(rows)) {
            return null
        }
        for (const row of rows) {
            if (!row || typeof row !== 'object') {
                return null
            }
            const candidate = row as Record<string, unknown>
            if (typeof candidate.name !== 'string' || typeof candidate.notes !== 'string') {
                return null
            }
            if (candidate.name.length > SAFEHOUSE_FUNCTION_TEXT_MAX || candidate.notes.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
                return null
            }
            if (!isSafehouseNumber(candidate.rank) || !isSafehouseNumber(candidate.space) || typeof candidate.r !== 'boolean') {
                return null
            }
            functions[section].push({
                name: candidate.name,
                rank: candidate.rank,
                r: candidate.r,
                space: candidate.space,
                notes: candidate.notes
            })
        }
    }
    return functions
}

function readPage1(value: unknown): PostedPage1 | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const page = value as Record<string, unknown>
    if (page.type !== 1 || typeof page.pageID !== 'number' || !Number.isFinite(page.pageID)) {
        return null
    }
    if (typeof page.name !== 'string' || typeof page.location !== 'string') {
        return null
    }
    if (page.name.length > SAFEHOUSE_HEADER_TEXT_MAX || page.location.length > SAFEHOUSE_HEADER_TEXT_MAX) {
        return null
    }
    if (!isSafehouseNumber(page.cRankLimit) || !isSafehouseNumber(page.wealth) || !isSafehouseNumber(page.spaceLimit) || !isSafehouseNumber(page.wear)) {
        return null
    }
    const functions = readFunctions(page.functions)
    if (!functions) {
        return null
    }
    return {
        pageID: page.pageID,
        name: storedHeaderName(page.name),
        location: page.location,
        cRankLimit: page.cRankLimit,
        wealth: page.wealth,
        spaceLimit: page.spaceLimit,
        wear: page.wear,
        functions
    }
}

function readPage2(value: unknown): PostedPage2 | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const page = value as Record<string, unknown>
    if (page.type !== 2 || typeof page.pageID !== 'number' || !Number.isFinite(page.pageID)) {
        return null
    }
    if (typeof page.npcs !== 'string' || typeof page.resources !== 'string') {
        return null
    }
    if (!Array.isArray(page.healing) || page.healing.length !== SAFEHOUSE_HEALING_CELLS) {
        return null
    }
    const healing: PostedHealing[] = []
    const seen = new Set<string>()
    for (const row of page.healing) {
        if (!row || typeof row !== 'object') {
            return null
        }
        const candidate = row as Record<string, unknown>
        if (typeof candidate.value !== 'string' || typeof candidate.index !== 'number' || typeof candidate.column !== 'number') {
            return null
        }
        if (!isSafehouseHealingCell(candidate.index, candidate.column)) {
            return null
        }
        const pair = `${candidate.index}:${candidate.column}`
        if (seen.has(pair)) {
            return null
        }
        if (candidate.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            return null
        }
        seen.add(pair)
        healing.push({ index: candidate.index, column: candidate.column, value: candidate.value })
    }
    if (seen.size !== SAFEHOUSE_HEALING_CELLS) {
        return null
    }
    if (!Array.isArray(page.income)) {
        return null
    }
    const income: PostedIncome[] = []
    for (const row of page.income) {
        if (!row || typeof row !== 'object') {
            return null
        }
        const candidate = row as Record<string, unknown>
        if (typeof candidate.source !== 'string' || typeof candidate.amount !== 'string' || typeof candidate.lastAccounting !== 'string') {
            return null
        }
        if (candidate.source.length > SAFEHOUSE_FUNCTION_TEXT_MAX
            || candidate.amount.length > SAFEHOUSE_FUNCTION_TEXT_MAX
            || candidate.lastAccounting.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            return null
        }
        income.push({
            id: typeof candidate.id === 'number' && Number.isFinite(candidate.id) ? candidate.id : 0,
            source: candidate.source,
            amount: candidate.amount,
            lastAccounting: candidate.lastAccounting
        })
    }
    return {
        pageID: page.pageID,
        npcs: page.npcs,
        resources: page.resources,
        healing,
        income
    }
}

function readStressHealingList(value: unknown): PostedHealing[] | null {
    if (!Array.isArray(value) || value.length !== SAFEHOUSE_STRESS_HEALING_CELLS) {
        return null
    }
    const healing: PostedHealing[] = []
    const seen = new Set<string>()
    for (const row of value) {
        if (!row || typeof row !== 'object') {
            return null
        }
        const candidate = row as Record<string, unknown>
        if (typeof candidate.value !== 'string' || typeof candidate.index !== 'number' || typeof candidate.column !== 'number') {
            return null
        }
        if (!isSafehouseStressHealingCell(candidate.index, candidate.column)) {
            return null
        }
        const pair = `${candidate.index}:${candidate.column}`
        if (seen.has(pair)) {
            return null
        }
        if (candidate.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            return null
        }
        seen.add(pair)
        healing.push({ index: candidate.index, column: candidate.column, value: candidate.value })
    }
    if (seen.size !== SAFEHOUSE_STRESS_HEALING_CELLS) {
        return null
    }
    return healing
}

function readStressResources(value: unknown): PostedStressResource[] | null {
    if (!Array.isArray(value) || value.length > SAFEHOUSE_STRESS_RESOURCES_CAP) {
        return null
    }
    const resources: PostedStressResource[] = []
    for (const row of value) {
        if (!row || typeof row !== 'object') {
            return null
        }
        const candidate = row as Record<string, unknown>
        if (typeof candidate.value !== 'string') {
            return null
        }
        if (candidate.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
            return null
        }
        resources.push({
            id: typeof candidate.id === 'number' && Number.isFinite(candidate.id) ? candidate.id : 0,
            value: candidate.value
        })
    }
    return resources
}

function readPage3(value: unknown): PostedPage3 | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const page = value as Record<string, unknown>
    if (page.type !== 3 || typeof page.pageID !== 'number' || !Number.isFinite(page.pageID)) {
        return null
    }
    if (typeof page.itemTreasury !== 'string') {
        return null
    }
    const healing = readStressHealingList(page.healing)
    if (!healing) {
        return null
    }
    const resources = readStressResources(page.resources)
    if (!resources) {
        return null
    }
    return {
        pageID: page.pageID,
        itemTreasury: page.itemTreasury,
        resources,
        healing
    }
}

function readPage4(value: unknown): PostedPage4 | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const page = value as Record<string, unknown>
    if (page.type !== 4 || typeof page.pageID !== 'number' || !Number.isFinite(page.pageID)) {
        return null
    }
    if (typeof page.scene !== 'string') {
        return null
    }
    if (page.name !== undefined && typeof page.name !== 'string') {
        return null
    }
    return {
        pageID: page.pageID,
        scene: page.scene,
        name: typeof page.name === 'string' ? page.name : ''
    }
}

function textTooLong(pages: unknown[]): boolean {
    return pages.some(page => {
        if (!page || typeof page !== 'object') {
            return false
        }
        const kind = (page as { type?: unknown }).type
        if (kind === 3) {
            const candidate = page as Record<string, unknown>
            if (typeof candidate.itemTreasury === 'string' && textareaCharCount(candidate.itemTreasury) > TEXTAREA_DEFAULT_MAX) {
                return true
            }
            if (Array.isArray(candidate.healing) && candidate.healing.some(row => {
                if (!row || typeof row !== 'object') {
                    return false
                }
                const slot = row as Record<string, unknown>
                return typeof slot.value === 'string' && slot.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX
            })) {
                return true
            }
            if (!Array.isArray(candidate.resources)) {
                return false
            }
            return candidate.resources.some(row => {
                if (!row || typeof row !== 'object') {
                    return false
                }
                const resource = row as Record<string, unknown>
                return typeof resource.value === 'string' && resource.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX
            })
        }
        if (kind === 2) {
            const candidate = page as Record<string, unknown>
            if ((typeof candidate.npcs === 'string' && textareaCharCount(candidate.npcs) > TEXTAREA_DEFAULT_MAX)
                || (typeof candidate.resources === 'string' && textareaCharCount(candidate.resources) > TEXTAREA_DEFAULT_MAX)) {
                return true
            }
            if (Array.isArray(candidate.healing) && candidate.healing.some(row => {
                if (!row || typeof row !== 'object') {
                    return false
                }
                const slot = row as Record<string, unknown>
                return typeof slot.value === 'string' && slot.value.length > SAFEHOUSE_FUNCTION_TEXT_MAX
            })) {
                return true
            }
            if (!Array.isArray(candidate.income)) {
                return false
            }
            return candidate.income.some(row => {
                if (!row || typeof row !== 'object') {
                    return false
                }
                const income = row as Record<string, unknown>
                return (typeof income.source === 'string' && income.source.length > SAFEHOUSE_FUNCTION_TEXT_MAX)
                    || (typeof income.amount === 'string' && income.amount.length > SAFEHOUSE_FUNCTION_TEXT_MAX)
                    || (typeof income.lastAccounting === 'string' && income.lastAccounting.length > SAFEHOUSE_FUNCTION_TEXT_MAX)
            })
        }
        if (kind !== 1) {
            return false
        }
        const candidate = page as Record<string, unknown>
        if (typeof candidate.name === 'string' && candidate.name.length > SAFEHOUSE_HEADER_TEXT_MAX) {
            return true
        }
        if (typeof candidate.location === 'string' && candidate.location.length > SAFEHOUSE_HEADER_TEXT_MAX) {
            return true
        }
        const functions = candidate.functions
        if (!functions || typeof functions !== 'object') {
            return false
        }
        for (const section of SAFEHOUSE_SECTIONS) {
            const rows = (functions as Record<string, unknown>)[section]
            if (!Array.isArray(rows)) {
                continue
            }
            for (const row of rows) {
                if (!row || typeof row !== 'object') {
                    continue
                }
                const cell = row as Record<string, unknown>
                if (typeof cell.name === 'string' && cell.name.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
                    return true
                }
                if (typeof cell.notes === 'string' && cell.notes.length > SAFEHOUSE_FUNCTION_TEXT_MAX) {
                    return true
                }
            }
        }
        return false
    })
}

async function writeHeader(pageID: number, page: PostedPage1): Promise<boolean> {
    const rows = await query(
        `insert into safehousePage1 (pageID, name, location, cRankLimit, wealth, spaceLimit, wear)
        values ($1, $2, $3, $4, $5, $6, $7)
        on conflict (pageID) do update set
            name = excluded.name,
            location = excluded.location,
            cRankLimit = excluded.cRankLimit,
            wealth = excluded.wealth,
            spaceLimit = excluded.spaceLimit,
            wear = excluded.wear
        returning pageID`,
        [
            pageID,
            page.name,
            page.location,
            sqlNumber(page.cRankLimit),
            sqlNumber(page.wealth),
            sqlNumber(page.spaceLimit),
            sqlNumber(page.wear)
        ]
    )
    return Number(rows[0]?.pageid) > 0
}

async function replaceFunctions(pageID: number, functions: SafehouseFunctions | PostedPage1['functions']): Promise<boolean> {
    await query(`delete from safehousePage1Functions where pageID = $1`, pageID)
    for (const section of SAFEHOUSE_SECTIONS) {
        const rows = functions[section] ?? []
        for (let index = 0; index < rows.length; index++) {
            const row = rows[index]
            const inserted = await query(
                `insert into safehousePage1Functions (pageID, section, name, rank, r, space, notes, index)
                values ($1, $2, $3, $4, $5, $6, $7, $8) returning id`,
                [pageID, section, row.name, sqlNumber(row.rank), row.r === true, sqlNumber(row.space), row.notes, index]
            )
            if (!(Number(inserted[0]?.id) > 0)) {
                return false
            }
        }
    }
    return true
}

async function updateExisting(safehouseID: number, index: number, page: PostedPage1): Promise<boolean> {
    const updated = await query(
        `update safehousePages set index = $1 where id = $2 and safehouseID = $3 and pageTypeID = 1 returning id`,
        [index, page.pageID, safehouseID]
    )
    if (!(Number(updated[0]?.id) > 0)) {
        return false
    }
    if (!await writeHeader(page.pageID, page)) {
        return false
    }
    return replaceFunctions(page.pageID, page.functions)
}

async function insertPage(safehouseID: number, index: number, page: PostedPage1): Promise<boolean> {
    const inserted = await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, index, 1]
    )
    const pageID = Number(inserted[0]?.id)
    if (!(pageID > 0)) {
        return false
    }
    if (!await writeHeader(pageID, page)) {
        return false
    }
    return replaceFunctions(pageID, page.functions)
}

async function writeIncome(pageID: number, income: PostedIncome[]): Promise<boolean> {
    const existing = await query(`select id from safehousePage2Income where pageID = $1`, pageID)
    const existingIDs = new Set(existing.map((row: { id: number | string }) => Number(row.id)))
    const kept = new Set<number>()
    for (let index = 0; index < income.length; index++) {
        const row = income[index]
        if (row.id > 0) {
            if (!existingIDs.has(row.id)) {
                return false
            }
            const updated = await query(
                `update safehousePage2Income set source = $1, amount = $2, lastAccounting = $3, index = $4 where id = $5 and pageID = $6 returning id`,
                [row.source, row.amount, row.lastAccounting, index, row.id, pageID]
            )
            if (!(Number(updated[0]?.id) > 0)) {
                return false
            }
            kept.add(row.id)
            continue
        }
        const inserted = await query(
            `insert into safehousePage2Income (pageID, source, amount, lastAccounting, index) values ($1, $2, $3, $4, $5) returning id`,
            [pageID, row.source, row.amount, row.lastAccounting, index]
        )
        if (!(Number(inserted[0]?.id) > 0)) {
            return false
        }
    }
    for (const id of existingIDs) {
        if (!kept.has(id)) {
            await query(`delete from safehousePage2Income where id = $1 and pageID = $2`, [id, pageID])
        }
    }
    return true
}

async function writeHealingTable(table: 'safehousePage2Healing' | 'safehousePage3Healing', pageID: number, healing: PostedHealing[]): Promise<boolean> {
    const posted = new Set(healing.map(row => `${row.index}:${row.column}`))
    for (const row of healing) {
        if (row.value === '') {
            await query(
                `delete from ${table} where pageID = $1 and index = $2 and chartColumn = $3`,
                [pageID, row.index, row.column]
            )
            continue
        }
        const updated = await query(
            `update ${table} set value = $1 where pageID = $2 and index = $3 and chartColumn = $4 returning id`,
            [row.value, pageID, row.index, row.column]
        )
        if (Number(updated[0]?.id) > 0) {
            continue
        }
        const inserted = await query(
            `insert into ${table} (pageID, value, index, chartColumn) values ($1, $2, $3, $4) returning id`,
            [pageID, row.value, row.index, row.column]
        )
        if (!(Number(inserted[0]?.id) > 0)) {
            return false
        }
    }
    const stored = await query(
        `select id, index, chartColumn from ${table} where pageID = $1`,
        pageID
    )
    for (const row of stored) {
        const column = row.chartcolumn
        const pair = column == null ? '' : `${Number(row.index)}:${Number(column)}`
        if (!posted.has(pair)) {
            await query(`delete from ${table} where id = $1 and pageID = $2`, [row.id, pageID])
        }
    }
    return true
}

async function writeHealing(pageID: number, healing: PostedHealing[]): Promise<boolean> {
    return writeHealingTable('safehousePage2Healing', pageID, healing)
}

async function writeStressHealing(pageID: number, healing: PostedHealing[]): Promise<boolean> {
    return writeHealingTable('safehousePage3Healing', pageID, healing)
}

async function writeStressResources(pageID: number, resources: PostedStressResource[]): Promise<boolean> {
    const existing = await query(`select id from safehousePage3Resources where pageID = $1`, pageID)
    const existingIDs = new Set(existing.map((row: { id: number | string }) => Number(row.id)))
    const kept = new Set<number>()
    let index = 0
    for (const row of resources) {
        if (row.value === '') {
            if (row.id > 0 && existingIDs.has(row.id)) {
                await query(`delete from safehousePage3Resources where id = $1 and pageID = $2`, [row.id, pageID])
            }
            continue
        }
        if (row.id > 0) {
            if (!existingIDs.has(row.id)) {
                return false
            }
            const updated = await query(
                `update safehousePage3Resources set value = $1, index = $2 where id = $3 and pageID = $4 returning id`,
                [row.value, index, row.id, pageID]
            )
            if (!(Number(updated[0]?.id) > 0)) {
                return false
            }
            kept.add(row.id)
            index += 1
            continue
        }
        const inserted = await query(
            `insert into safehousePage3Resources (pageID, value, index) values ($1, $2, $3) returning id`,
            [pageID, row.value, index]
        )
        if (!(Number(inserted[0]?.id) > 0)) {
            return false
        }
        index += 1
    }
    for (const id of existingIDs) {
        if (!kept.has(id)) {
            await query(`delete from safehousePage3Resources where id = $1 and pageID = $2`, [id, pageID])
        }
    }
    return true
}

async function updateExistingPage2(safehouseID: number, index: number, page: PostedPage2): Promise<boolean> {
    const updated = await query(
        `update safehousePages set index = $1 where id = $2 and safehouseID = $3 and pageTypeID = 2 returning id`,
        [index, page.pageID, safehouseID]
    )
    if (!(Number(updated[0]?.id) > 0)) {
        return false
    }
    const rows = await query(
        `update safehousePage2 set npcs = $1, resources = $2 where pageID = $3 returning pageID`,
        [page.npcs, page.resources, page.pageID]
    )
    if (!(Number(rows[0]?.pageid) > 0)) {
        return false
    }
    if (!await writeHealing(page.pageID, page.healing)) {
        return false
    }
    return writeIncome(page.pageID, page.income)
}

async function insertPage2(safehouseID: number, index: number, page: PostedPage2): Promise<boolean> {
    const inserted = await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, index, 2]
    )
    const pageID = Number(inserted[0]?.id)
    if (!(pageID > 0)) {
        return false
    }
    const rows = await query(
        `insert into safehousePage2 (pageID, npcs, resources) values ($1, $2, $3) returning pageID`,
        [pageID, page.npcs, page.resources]
    )
    if (!(Number(rows[0]?.pageid) > 0)) {
        return false
    }
    if (!await writeHealing(pageID, page.healing)) {
        return false
    }
    return writeIncome(pageID, page.income)
}

async function updateExistingPage3(safehouseID: number, index: number, page: PostedPage3): Promise<boolean> {
    const updated = await query(
        `update safehousePages set index = $1 where id = $2 and safehouseID = $3 and pageTypeID = 3 returning id`,
        [index, page.pageID, safehouseID]
    )
    if (!(Number(updated[0]?.id) > 0)) {
        return false
    }
    const rows = await query(
        `update safehousePage3 set itemTreasury = $1 where pageID = $2 returning pageID`,
        [page.itemTreasury, page.pageID]
    )
    if (!(Number(rows[0]?.pageid) > 0)) {
        return false
    }
    if (!await writeStressHealing(page.pageID, page.healing)) {
        return false
    }
    return writeStressResources(page.pageID, page.resources)
}

async function insertPage3(safehouseID: number, index: number, page: PostedPage3): Promise<boolean> {
    const inserted = await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, index, 3]
    )
    const pageID = Number(inserted[0]?.id)
    if (!(pageID > 0)) {
        return false
    }
    const rows = await query(
        `insert into safehousePage3 (pageID, itemTreasury) values ($1, $2) returning pageID`,
        [pageID, page.itemTreasury]
    )
    if (!(Number(rows[0]?.pageid) > 0)) {
        return false
    }
    if (!await writeStressHealing(pageID, page.healing)) {
        return false
    }
    return writeStressResources(pageID, page.resources)
}

async function updateExistingPage4(safehouseID: number, index: number, page: PostedPage4): Promise<boolean> {
    const updated = await query(
        `update safehousePages set index = $1 where id = $2 and safehouseID = $3 and pageTypeID = 4 returning id`,
        [index, page.pageID, safehouseID]
    )
    if (!(Number(updated[0]?.id) > 0)) {
        return false
    }
    const rows = await query(
        `update safehousePage4 set scene = $1, name = $2 where pageID = $3 returning pageID`,
        [page.scene, page.name, page.pageID]
    )
    return Number(rows[0]?.pageid) > 0
}

async function insertPage4(safehouseID: number, index: number, page: PostedPage4): Promise<boolean> {
    const inserted = await query(
        `insert into safehousePages (safehouseID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [safehouseID, index, 4]
    )
    const pageID = Number(inserted[0]?.id)
    if (!(pageID > 0)) {
        return false
    }
    const rows = await query(
        `insert into safehousePage4 (pageID, scene, name) values ($1, $2, $3) returning pageID`,
        [pageID, page.scene, page.name]
    )
    return Number(rows[0]?.pageid) > 0
}

async function keepUnknown(safehouseID: number, index: number, pageID: number) {
    await query(
        `update safehousePages set index = $1 where id = $2 and safehouseID = $3 and pageTypeID <> 1`,
        [index, pageID, safehouseID]
    )
}

export async function editSafehouse(request: EditRequest, response: Response) {
    const safehouseID = +request.params.safehouseID
    if (isNaN(safehouseID)) {
        checkForContentTypeBeforeSending(response, { message: 'Bad ID' })
        return
    }

    const ownerRows = await query(`select userID as userid from safehouses where id = $1`, safehouseID)
    if (!(request.user?.id && Number(ownerRows[0]?.userid) === request.user.id)) {
        checkForContentTypeBeforeSending(response, { message: "You Don't Own This Safehouse" })
        return
    }

    const pages = Array.isArray(request.body?.pages) ? request.body.pages : []
    if (pages.length > SAFEHOUSE_SHEET_MAX) {
        checkForContentTypeBeforeSending(response, { message: SAFEHOUSE_SHEET_CAP_MESSAGE })
        return
    }
    if (!pages.some(page => !!page && typeof page === 'object' && (page as { type?: unknown }).type === 1)) {
        checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
        return
    }
    if (textTooLong(pages)) {
        checkForContentTypeBeforeSending(response, { message: 'Text is too long' })
        return
    }
    if (!safehouseNotesScenesWithinCap(pages)) {
        checkForContentTypeBeforeSending(response, { message: 'Notes sheet is limited to 100 MB' })
        return
    }
    if (pages.some(page => !!page && typeof page === 'object' && (page as { type?: unknown }).type === 4 && typeof (page as { name?: unknown }).name === 'string' && ((page as { name: string }).name.length > NOTES_NAME_MAX))) {
        checkForContentTypeBeforeSending(response, { message: NOTES_NAME_TOO_LONG })
        return
    }

    const existingRows = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 1`,
        safehouseID
    )
    const existingIDs = existingRows.map((row: { id: number | string }) => Number(row.id))
    const existingDamageRows = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 2`,
        safehouseID
    )
    const existingDamageIDs = existingDamageRows.map((row: { id: number | string }) => Number(row.id))
    const existingStressRows = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 3`,
        safehouseID
    )
    const existingStressIDs = existingStressRows.map((row: { id: number | string }) => Number(row.id))
    const existingNotesRows = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 4`,
        safehouseID
    )
    const existingNotesIDs = existingNotesRows.map((row: { id: number | string }) => Number(row.id))
    const kept = new Set<number>()
    const keptDamage = new Set<number>()
    const keptStress = new Set<number>()
    const keptNotes = new Set<number>()
    let postedType1 = 0
    let postedType2 = 0
    let postedType3 = 0
    let postedType4 = 0
    for (let index = 0; index < pages.length; index++) {
        const page = pages[index] as { type?: unknown, pageID?: unknown }
        if (page?.type === 404 && typeof page.pageID === 'number') {
            await keepUnknown(safehouseID, index, page.pageID)
            continue
        }
        if (page?.type === 2) {
            const parsed = readPage2(page)
            if (!parsed) {
                checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
                return
            }
            postedType2 += 1
            const wrote = parsed.pageID > 0
                ? await updateExistingPage2(safehouseID, index, parsed)
                : await insertPage2(safehouseID, index, parsed)
            if (!wrote) {
                checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
                return
            }
            if (parsed.pageID > 0) {
                keptDamage.add(parsed.pageID)
            }
            continue
        }
        if (page?.type === 3) {
            const parsed = readPage3(page)
            if (!parsed) {
                checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
                return
            }
            postedType3 += 1
            const wrote = parsed.pageID > 0
                ? await updateExistingPage3(safehouseID, index, parsed)
                : await insertPage3(safehouseID, index, parsed)
            if (!wrote) {
                checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
                return
            }
            if (parsed.pageID > 0) {
                keptStress.add(parsed.pageID)
            }
            continue
        }
        if (page?.type === 4) {
            const parsed = readPage4(page)
            if (!parsed) {
                checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
                return
            }
            postedType4 += 1
            const wrote = parsed.pageID > 0
                ? await updateExistingPage4(safehouseID, index, parsed)
                : await insertPage4(safehouseID, index, parsed)
            if (!wrote) {
                checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
                return
            }
            if (parsed.pageID > 0) {
                keptNotes.add(parsed.pageID)
            }
            continue
        }
        if (page?.type !== 1) {
            continue
        }
        const parsed = readPage1(page)
        if (!parsed) {
            checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
            return
        }
        postedType1 += 1
        const wrote = parsed.pageID > 0
            ? await updateExisting(safehouseID, index, parsed)
            : await insertPage(safehouseID, index, parsed)
        if (!wrote) {
            checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
            return
        }
        if (parsed.pageID > 0) {
            kept.add(parsed.pageID)
        }
    }

    const omitted = existingIDs.filter((id: number) => !kept.has(id))
    for (const pageID of omitted) {
        await query(`delete from safehousePage1Functions where pageID = $1`, pageID)
        await query(`delete from safehousePage1 where pageID = $1`, pageID)
        await query(`delete from safehousePages where id = $1 and safehouseID = $2 and pageTypeID = 1`, [pageID, safehouseID])
    }
    if (omitted.length > 0) {
        const remaining = await query(
            `select id from safehousePages where safehouseID = $1 and pageTypeID = 1`,
            safehouseID
        )
        const remainingIDs = remaining.map((row: { id: number | string }) => Number(row.id))
        if (omitted.some((id: number) => remainingIDs.includes(id))) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
    }

    const omittedDamage = existingDamageIDs.filter((id: number) => !keptDamage.has(id))
    for (const pageID of omittedDamage) {
        await query(`delete from safehousePage2Healing where pageID = $1`, pageID)
        await query(`delete from safehousePage2Income where pageID = $1`, pageID)
        await query(`delete from safehousePage2 where pageID = $1`, pageID)
        await query(`delete from safehousePages where id = $1 and safehouseID = $2 and pageTypeID = 2`, [pageID, safehouseID])
    }
    if (omittedDamage.length > 0) {
        const remainingDamage = await query(
            `select id from safehousePages where safehouseID = $1 and pageTypeID = 2`,
            safehouseID
        )
        const remainingDamageIDs = remainingDamage.map((row: { id: number | string }) => Number(row.id))
        if (omittedDamage.some((id: number) => remainingDamageIDs.includes(id))) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
    }

    const omittedStress = existingStressIDs.filter((id: number) => !keptStress.has(id))
    for (const pageID of omittedStress) {
        await query(`delete from safehousePage3Healing where pageID = $1`, pageID)
        await query(`delete from safehousePage3Resources where pageID = $1`, pageID)
        await query(`delete from safehousePage3 where pageID = $1`, pageID)
        await query(`delete from safehousePages where id = $1 and safehouseID = $2 and pageTypeID = 3`, [pageID, safehouseID])
    }
    if (omittedStress.length > 0) {
        const remainingStress = await query(
            `select id from safehousePages where safehouseID = $1 and pageTypeID = 3`,
            safehouseID
        )
        const remainingStressIDs = remainingStress.map((row: { id: number | string }) => Number(row.id))
        if (omittedStress.some((id: number) => remainingStressIDs.includes(id))) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
    }

    const omittedNotes = existingNotesIDs.filter((id: number) => !keptNotes.has(id))
    for (const pageID of omittedNotes) {
        await query(`delete from safehousePage4 where pageID = $1`, pageID)
        await query(`delete from safehousePages where id = $1 and safehouseID = $2 and pageTypeID = 4`, [pageID, safehouseID])
    }
    if (omittedNotes.length > 0) {
        const remainingNotes = await query(
            `select id from safehousePages where safehouseID = $1 and pageTypeID = 4`,
            safehouseID
        )
        const remainingNotesIDs = remainingNotes.map((row: { id: number | string }) => Number(row.id))
        if (omittedNotes.some((id: number) => remainingNotesIDs.includes(id))) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
    }

    const storedType1 = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 1`,
        safehouseID
    )
    if (storedType1.length < postedType1) {
        checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
        return
    }
    const storedType2 = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 2`,
        safehouseID
    )
    if (storedType2.length < postedType2) {
        checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
        return
    }
    const storedType3 = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 3`,
        safehouseID
    )
    if (storedType3.length < postedType3) {
        checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
        return
    }
    const storedType4 = await query(
        `select id from safehousePages where safehouseID = $1 and pageTypeID = 4`,
        safehouseID
    )
    if (storedType4.length < postedType4) {
        checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
        return
    }

    await viewSafehouse(request, response)
}
