import {
    Safehouse,
    SafehouseFunctions,
    SafehouseNumber,
    SafehousePage,
    SafehousePage1,
    SafehousePage2,
    SafehousePage3,
    SafehousePage4,
    SafehouseSection,
    emptyFunctions,
    isSafehouseHealingCell,
    isSafehouseStressHealingCell,
    isSection
} from '@vault/common/interfaces/safehouse/safehouse'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

export interface SafehouseRequest extends Request {
    params: {
        safehouseID: string
    }
}

function numberOrBlank(value: unknown): SafehouseNumber {
    if (value === null || value === undefined || value === '') {
        return ''
    }
    const numeric = typeof value === 'number' ? value : Number(value)
    return Number.isFinite(numeric) ? numeric : ''
}

function storedName(value: unknown): string {
    return typeof value === 'string' && value.trim() ? value : 'New Safehouse'
}

async function assemblePage1(pageID: number): Promise<SafehousePage1> {
    const headerRows = await query(
        `select name, location, cRankLimit as cranklimit, wealth, spaceLimit as spacelimit, wear
        from safehousePage1 where pageID = $1`,
        pageID
    )
    const header = headerRows[0] ?? {}
    const functionRows = await query(
        `select id, section, name, rank, r, space, notes
        from safehousePage1Functions
        where pageID = $1
        order by index`,
        pageID
    )
    const functions: SafehouseFunctions = emptyFunctions()
    for (const row of functionRows) {
        if (!isSection(row.section)) {
            continue
        }
        const section: SafehouseSection = row.section
        functions[section].push({
            id: Number(row.id),
            name: typeof row.name === 'string' ? row.name : '',
            rank: numberOrBlank(row.rank),
            r: row.r === true,
            space: numberOrBlank(row.space),
            notes: typeof row.notes === 'string' ? row.notes : ''
        })
    }
    return {
        type: 1,
        pageID,
        name: typeof header.name === 'string' ? header.name : 'New Safehouse',
        location: typeof header.location === 'string' ? header.location : '',
        cRankLimit: numberOrBlank(header.cranklimit),
        wealth: numberOrBlank(header.wealth),
        spaceLimit: numberOrBlank(header.spacelimit),
        wear: numberOrBlank(header.wear),
        functions
    }
}

function mapHealingRows(
    healingRows: { id: number | string, index?: unknown, chartcolumn?: unknown, value?: unknown }[],
    isLegalCell: (index: number, column: number) => boolean = isSafehouseHealingCell
) {
    return healingRows.flatMap(slot => {
        if (slot.chartcolumn == null) {
            return []
        }
        const index = Number(slot.index)
        const column = Number(slot.chartcolumn)
        if (!Number.isInteger(column) || !isLegalCell(index, column)) {
            return []
        }
        return [{
            id: Number(slot.id),
            index,
            column,
            value: typeof slot.value === 'string' ? slot.value : ''
        }]
    })
}

async function assemblePage2(pageID: number): Promise<SafehousePage2> {
    const rows = await query(
        `select npcs, resources from safehousePage2 where pageID = $1`,
        pageID
    )
    const row = rows[0]
    if (!row) {
        return {
            type: 2,
            pageID,
            npcs: '',
            resources: '',
            healing: [],
            income: []
        }
    }
    const healingRows = await query(
        `select id, index, chartColumn, value from safehousePage2Healing where pageID = $1 order by index, chartColumn`,
        pageID
    )
    const incomeRows = await query(
        `select id, source, amount, lastaccounting from safehousePage2Income where pageID = $1 order by index`,
        pageID
    )
    return {
        type: 2,
        pageID,
        npcs: typeof row.npcs === 'string' ? row.npcs : '',
        resources: typeof row.resources === 'string' ? row.resources : '',
        healing: mapHealingRows(healingRows),
        income: incomeRows.map((income: { id: number | string, source?: unknown, amount?: unknown, lastaccounting?: unknown }) => ({
            id: Number(income.id),
            source: typeof income.source === 'string' ? income.source : '',
            amount: typeof income.amount === 'string' ? income.amount : '',
            lastAccounting: typeof income.lastaccounting === 'string' ? income.lastaccounting : ''
        }))
    }
}

async function assemblePage3(pageID: number): Promise<SafehousePage3> {
    const rows = await query(
        `select itemTreasury from safehousePage3 where pageID = $1`,
        pageID
    )
    const row = rows[0]
    if (!row) {
        return {
            type: 3,
            pageID,
            itemTreasury: '',
            resources: [],
            healing: []
        }
    }
    const healingRows = await query(
        `select id, index, chartColumn, value from safehousePage3Healing where pageID = $1 order by index, chartColumn`,
        pageID
    )
    const resourceRows = await query(
        `select id, value from safehousePage3Resources where pageID = $1 order by index`,
        pageID
    )
    return {
        type: 3,
        pageID,
        itemTreasury: typeof row.itemtreasury === 'string' ? row.itemtreasury : '',
        resources: resourceRows.map((resource: { id: number | string, value?: unknown }) => ({
            id: Number(resource.id),
            value: typeof resource.value === 'string' ? resource.value : ''
        })),
        healing: mapHealingRows(healingRows, isSafehouseStressHealingCell)
    }
}

async function assemblePage4(pageID: number): Promise<SafehousePage4> {
    const rows = await query(`select scene, name from safehousePage4 where pageID = $1`, pageID)
    const row = rows[0]
    return {
        type: 4,
        pageID,
        scene: typeof row?.scene === 'string' ? row.scene : '',
        name: typeof row?.name === 'string' ? row.name : ''
    }
}

export async function assembleSafehouse(safehouseID: number, userID: number | undefined): Promise<Safehouse | { message: string }> {
    const pageRows = await query(
        `select id, pageTypeID as pagetypeid from safehousePages where safehouseID = $1 order by index`,
        safehouseID
    )
    if (pageRows.length === 0) {
        return { message: 'No Pages' }
    }

    const ownerRows = await query(`select userID as userid from safehouses where id = $1`, safehouseID)
    const pages: SafehousePage[] = []
    for (const row of pageRows) {
        const pageID = Number(row.id)
        if (Number(row.pagetypeid) === 1) {
            pages.push(await assemblePage1(pageID))
        } else if (Number(row.pagetypeid) === 2) {
            pages.push(await assemblePage2(pageID))
        } else if (Number(row.pagetypeid) === 3) {
            pages.push(await assemblePage3(pageID))
        } else if (Number(row.pagetypeid) === 4) {
            pages.push(await assemblePage4(pageID))
        } else {
            pages.push({ type: 404, pageID })
        }
    }
    const first = pages.find((page): page is SafehousePage1 => page.type === 1)
    return {
        id: safehouseID,
        name: storedName(first?.name),
        ownsThisSafehouse: !!userID && Number(ownerRows[0]?.userid) === userID,
        pages
    }
}

export async function viewSafehouse(request: SafehouseRequest, response: Response) {
    const safehouseID = +request.params.safehouseID
    if (isNaN(safehouseID)) {
        checkForContentTypeBeforeSending(response, { message: 'Bad ID' })
        return
    }
    const body = await assembleSafehouse(safehouseID, request.user?.id)
    checkForContentTypeBeforeSending(response, body)
}
