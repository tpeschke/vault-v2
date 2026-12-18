import {
    CLAN_DEFAULT_NAME,
    CLAN_GIFT_CAP,
    CLAN_HEADER_TEXT_MAX,
    CLAN_KIN_CAP,
    CLAN_KITH_CAP,
    CLAN_LIST_TEXT_MAX,
    CLAN_SHEET_CAP_MESSAGE,
    CLAN_SHEET_MAX
} from '@vault/common/interfaces/clan/clan'
import { NOTES_NAME_MAX, NOTES_NAME_TOO_LONG, NOTES_SCENE_MAX_BYTES } from '@vault/common/interfaces/v2/page4/notesScene'
import { textareaCaps, textareaCharCount } from '@vault/common/textareaLimits'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response } from '../../interfaces/apiInterfaces'
import { ClanRequest, viewClan } from '../view/viewClan'
import { clanNotesScenesWithinCap } from './saveClanNotesScene'

interface EditRequest extends ClanRequest {
    body: {
        pages?: unknown
    }
}

interface PostedGift {
    gift: string,
    because: string
}

interface PostedNameRow {
    name: string
}

interface PostedPage1 {
    pageID: number,
    name: string,
    capability: string,
    gifts: PostedGift[],
    kith: PostedNameRow[],
    kin: PostedNameRow[],
    treasury: string,
    sigil: string
}

interface PostedPage2 {
    pageID: number,
    scene: string,
    name: string
}

function storedHeaderName(name: string): string {
    return name.trim() ? name : CLAN_DEFAULT_NAME
}

function readGifts(value: unknown): PostedGift[] | null {
    if (!Array.isArray(value) || value.length > CLAN_GIFT_CAP) {
        return null
    }
    const gifts: PostedGift[] = []
    for (const row of value) {
        if (!row || typeof row !== 'object') {
            return null
        }
        const candidate = row as Record<string, unknown>
        if (typeof candidate.gift !== 'string' || typeof candidate.because !== 'string') {
            return null
        }
        if (candidate.gift.length > CLAN_LIST_TEXT_MAX || candidate.because.length > CLAN_LIST_TEXT_MAX) {
            return null
        }
        gifts.push({ gift: candidate.gift, because: candidate.because })
    }
    return gifts
}

function readNameRows(value: unknown, cap: number): PostedNameRow[] | null {
    if (!Array.isArray(value) || value.length > cap) {
        return null
    }
    const rows: PostedNameRow[] = []
    for (const row of value) {
        if (!row || typeof row !== 'object') {
            return null
        }
        const candidate = row as Record<string, unknown>
        if (typeof candidate.name !== 'string' || candidate.name.length > CLAN_LIST_TEXT_MAX) {
            return null
        }
        rows.push({ name: candidate.name })
    }
    return rows
}

function readPage1(value: unknown): PostedPage1 | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const page = value as Record<string, unknown>
    if (page.type !== 1 || typeof page.pageID !== 'number' || !Number.isFinite(page.pageID)) {
        return null
    }
    if (typeof page.name !== 'string' || typeof page.capability !== 'string' || typeof page.treasury !== 'string' || typeof page.sigil !== 'string') {
        return null
    }
    if (page.name.length > CLAN_HEADER_TEXT_MAX || page.capability.length > CLAN_HEADER_TEXT_MAX) {
        return null
    }
    if (textareaCharCount(page.treasury) > textareaCaps.clanTreasury) {
        return null
    }
    const gifts = readGifts(page.gifts)
    const kith = readNameRows(page.kith, CLAN_KITH_CAP)
    const kin = readNameRows(page.kin, CLAN_KIN_CAP)
    if (!gifts || !kith || !kin) {
        return null
    }
    return {
        pageID: page.pageID,
        name: storedHeaderName(page.name),
        capability: page.capability,
        gifts,
        kith,
        kin,
        treasury: page.treasury,
        sigil: page.sigil
    }
}

function clanSigilsWithinCap(pages: unknown[]): boolean {
    for (const page of pages) {
        if (!page || typeof page !== 'object' || (page as { type?: unknown }).type !== 1) {
            continue
        }
        const sigil = (page as { sigil?: unknown }).sigil
        if (typeof sigil !== 'string') {
            return false
        }
        if (Buffer.byteLength(sigil, 'utf8') > NOTES_SCENE_MAX_BYTES) {
            return false
        }
        if (sigil === '') {
            continue
        }
        let parsed: unknown
        try {
            parsed = JSON.parse(sigil)
        } catch {
            return false
        }
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            return false
        }
        if (!Array.isArray((parsed as { elements?: unknown }).elements)) {
            return false
        }
    }
    return true
}

function readPage2(value: unknown): PostedPage2 | null {
    if (!value || typeof value !== 'object') {
        return null
    }
    const page = value as Record<string, unknown>
    if (page.type !== 2 || typeof page.pageID !== 'number' || !Number.isFinite(page.pageID)) {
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
        const candidate = page as Record<string, unknown>
        if (candidate.type !== 1) {
            return false
        }
        if (typeof candidate.name === 'string' && candidate.name.length > CLAN_HEADER_TEXT_MAX) {
            return true
        }
        if (typeof candidate.capability === 'string' && candidate.capability.length > CLAN_HEADER_TEXT_MAX) {
            return true
        }
        if (typeof candidate.treasury === 'string' && textareaCharCount(candidate.treasury) > textareaCaps.clanTreasury) {
            return true
        }
        if (Array.isArray(candidate.gifts)) {
            for (const row of candidate.gifts) {
                if (!row || typeof row !== 'object') {
                    continue
                }
                const cell = row as Record<string, unknown>
                if (typeof cell.gift === 'string' && cell.gift.length > CLAN_LIST_TEXT_MAX) {
                    return true
                }
                if (typeof cell.because === 'string' && cell.because.length > CLAN_LIST_TEXT_MAX) {
                    return true
                }
            }
        }
        for (const key of ['kith', 'kin'] as const) {
            const rows = candidate[key]
            if (!Array.isArray(rows)) {
                continue
            }
            for (const row of rows) {
                if (!row || typeof row !== 'object') {
                    continue
                }
                const name = (row as Record<string, unknown>).name
                if (typeof name === 'string' && name.length > CLAN_LIST_TEXT_MAX) {
                    return true
                }
            }
        }
        return false
    })
}

async function writeHeader(pageID: number, page: PostedPage1): Promise<boolean> {
    const rows = await query(
        `insert into clanPage1 (pageID, name, capability, treasury, sigil)
        values ($1, $2, $3, $4, $5)
        on conflict (pageID) do update set
            name = excluded.name,
            capability = excluded.capability,
            treasury = excluded.treasury,
            sigil = excluded.sigil
        returning pageID`,
        [pageID, page.name, page.capability, page.treasury, page.sigil]
    )
    return Number(rows[0]?.pageid) > 0
}

async function replaceGifts(pageID: number, gifts: PostedGift[]): Promise<boolean> {
    await query(`delete from clanPage1Gifts where pageID = $1`, pageID)
    for (let index = 0; index < gifts.length; index++) {
        const row = gifts[index]
        const inserted = await query(
            `insert into clanPage1Gifts (pageID, gift, because, index) values ($1, $2, $3, $4) returning id`,
            [pageID, row.gift, row.because, index]
        )
        if (!(Number(inserted[0]?.id) > 0)) {
            return false
        }
    }
    return true
}

async function replaceNameRows(
    table: 'clanPage1Kith' | 'clanPage1Kin',
    pageID: number,
    rows: PostedNameRow[]
): Promise<boolean> {
    await query(`delete from ${table} where pageID = $1`, pageID)
    for (let index = 0; index < rows.length; index++) {
        const inserted = await query(
            `insert into ${table} (pageID, name, index) values ($1, $2, $3) returning id`,
            [pageID, rows[index].name, index]
        )
        if (!(Number(inserted[0]?.id) > 0)) {
            return false
        }
    }
    return true
}

async function updateExistingPage1(clanID: number, index: number, page: PostedPage1): Promise<boolean> {
    const updated = await query(
        `update clanPages set index = $1 where id = $2 and clanID = $3 and pageTypeID = 1 returning id`,
        [index, page.pageID, clanID]
    )
    if (!(Number(updated[0]?.id) > 0)) {
        return false
    }
    if (!await writeHeader(page.pageID, page)) {
        return false
    }
    if (!await replaceGifts(page.pageID, page.gifts)) {
        return false
    }
    if (!await replaceNameRows('clanPage1Kith', page.pageID, page.kith)) {
        return false
    }
    return replaceNameRows('clanPage1Kin', page.pageID, page.kin)
}

async function insertPage1(clanID: number, index: number, page: PostedPage1): Promise<boolean> {
    const inserted = await query(
        `insert into clanPages (clanID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [clanID, index, 1]
    )
    const pageID = Number(inserted[0]?.id)
    if (!(pageID > 0)) {
        return false
    }
    if (!await writeHeader(pageID, page)) {
        return false
    }
    if (!await replaceGifts(pageID, page.gifts)) {
        return false
    }
    if (!await replaceNameRows('clanPage1Kith', pageID, page.kith)) {
        return false
    }
    return replaceNameRows('clanPage1Kin', pageID, page.kin)
}

async function updateExistingPage2(clanID: number, index: number, page: PostedPage2): Promise<boolean> {
    const updated = await query(
        `update clanPages set index = $1 where id = $2 and clanID = $3 and pageTypeID = 2 returning id`,
        [index, page.pageID, clanID]
    )
    if (!(Number(updated[0]?.id) > 0)) {
        return false
    }
    const rows = await query(
        `update clanPage2 set scene = $1, name = $2 where pageID = $3 returning pageID`,
        [page.scene, page.name, page.pageID]
    )
    return Number(rows[0]?.pageid) > 0
}

async function insertPage2(clanID: number, index: number, page: PostedPage2): Promise<boolean> {
    const inserted = await query(
        `insert into clanPages (clanID, index, pageTypeID) values ($1, $2, $3) returning id`,
        [clanID, index, 2]
    )
    const pageID = Number(inserted[0]?.id)
    if (!(pageID > 0)) {
        return false
    }
    const rows = await query(
        `insert into clanPage2 (pageID, scene, name) values ($1, $2, $3) returning pageID`,
        [pageID, page.scene, page.name]
    )
    return Number(rows[0]?.pageid) > 0
}

async function keepUnknown(clanID: number, index: number, pageID: number) {
    await query(
        `update clanPages set index = $1 where id = $2 and clanID = $3 and pageTypeID <> 1`,
        [index, pageID, clanID]
    )
}

export async function editClan(request: EditRequest, response: Response) {
    const clanID = +request.params.clanID
    if (isNaN(clanID)) {
        checkForContentTypeBeforeSending(response, { message: 'Bad ID' })
        return
    }

    const ownerRows = await query(`select userID as userid from clans where id = $1`, clanID)
    if (!(request.user?.id && Number(ownerRows[0]?.userid) === request.user.id)) {
        checkForContentTypeBeforeSending(response, { message: "You Don't Own This Clan" })
        return
    }

    const pages = Array.isArray(request.body?.pages) ? request.body.pages : []
    if (pages.length > CLAN_SHEET_MAX) {
        checkForContentTypeBeforeSending(response, { message: CLAN_SHEET_CAP_MESSAGE })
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
    if (!clanNotesScenesWithinCap(pages)) {
        checkForContentTypeBeforeSending(response, { message: 'Notes sheet is limited to 100 MB' })
        return
    }
    if (pages.some(page => !!page && typeof page === 'object' && (page as { type?: unknown }).type === 2 && typeof (page as { name?: unknown }).name === 'string' && ((page as { name: string }).name.length > NOTES_NAME_MAX))) {
        checkForContentTypeBeforeSending(response, { message: NOTES_NAME_TOO_LONG })
        return
    }
    if (!clanSigilsWithinCap(pages)) {
        checkForContentTypeBeforeSending(response, { message: 'Sigil is limited to 100 MB' })
        return
    }

    const existingRows = await query(
        `select id from clanPages where clanID = $1 and pageTypeID = 1`,
        clanID
    )
    const existingIDs = existingRows.map((row: { id: number | string }) => Number(row.id))
    const existingNotesRows = await query(
        `select id from clanPages where clanID = $1 and pageTypeID = 2`,
        clanID
    )
    const existingNotesIDs = existingNotesRows.map((row: { id: number | string }) => Number(row.id))
    const kept = new Set<number>()
    const keptNotes = new Set<number>()
    let postedType1 = 0
    let postedType2 = 0

    for (let index = 0; index < pages.length; index++) {
        const page = pages[index] as { type?: unknown, pageID?: unknown }
        if (page?.type === 404 && typeof page.pageID === 'number') {
            await keepUnknown(clanID, index, page.pageID)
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
                ? await updateExistingPage2(clanID, index, parsed)
                : await insertPage2(clanID, index, parsed)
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
            ? await updateExistingPage1(clanID, index, parsed)
            : await insertPage1(clanID, index, parsed)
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
        await query(`delete from clanPage1Gifts where pageID = $1`, pageID)
        await query(`delete from clanPage1Kith where pageID = $1`, pageID)
        await query(`delete from clanPage1Kin where pageID = $1`, pageID)
        await query(`delete from clanPage1 where pageID = $1`, pageID)
        await query(`delete from clanPages where id = $1 and clanID = $2 and pageTypeID = 1`, [pageID, clanID])
    }
    if (omitted.length > 0) {
        const remaining = await query(
            `select id from clanPages where clanID = $1 and pageTypeID = 1`,
            clanID
        )
        const remainingIDs = remaining.map((row: { id: number | string }) => Number(row.id))
        if (omitted.some((id: number) => remainingIDs.includes(id))) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
    }

    const omittedNotes = existingNotesIDs.filter((id: number) => !keptNotes.has(id))
    for (const pageID of omittedNotes) {
        await query(`delete from clanPage2 where pageID = $1`, pageID)
        await query(`delete from clanPages where id = $1 and clanID = $2 and pageTypeID = 2`, [pageID, clanID])
    }
    if (omittedNotes.length > 0) {
        const remainingNotes = await query(
            `select id from clanPages where clanID = $1 and pageTypeID = 2`,
            clanID
        )
        const remainingNotesIDs = remainingNotes.map((row: { id: number | string }) => Number(row.id))
        if (omittedNotes.some((id: number) => remainingNotesIDs.includes(id))) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
    }

    const storedType1 = await query(
        `select id from clanPages where clanID = $1 and pageTypeID = 1`,
        clanID
    )
    if (storedType1.length < postedType1) {
        checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
        return
    }
    const storedType2 = await query(
        `select id from clanPages where clanID = $1 and pageTypeID = 2`,
        clanID
    )
    if (storedType2.length < postedType2) {
        checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
        return
    }

    await viewClan(request, response)
}
