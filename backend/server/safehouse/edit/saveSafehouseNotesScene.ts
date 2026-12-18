import {
    NOTES_NAME_MAX,
    NOTES_NAME_TOO_LONG,
    NOTES_SCENE_MAX_BYTES,
    NOTES_STROKE_MINT_FAILED,
    NOTES_STROKE_MISSING_SAFEHOUSE,
    NOTES_STROKE_OVER_CAP,
    NOTES_STROKE_UNREADABLE,
    notesNameOrEmpty
} from '@vault/common/interfaces/v2/page4/notesScene'
import { SAFEHOUSE_SHEET_CAP_MESSAGE, SAFEHOUSE_SHEET_MAX } from '@vault/common/interfaces/safehouse/safehouse'
import query from '../../db/database'

const updateSceneSQL = `update safehousePage4 as notes
set scene = $1
from safehousePages as pages
where notes.pageID = pages.id
  and pages.id = $2
  and pages.safehouseID = $3
  and pages.pageTypeID = 4
returning notes.pageID`

const countSheetsSQL = `select id from safehousePages where safehouseID = $1`
const shiftIndexSQL = `update safehousePages set index = index + 1 where safehouseID = $1 and index >= $2`
const insertPageSQL = `insert into safehousePages (index, pageTypeID, safehouseID) values ($1, 4, $2) returning id`
const insertNotesSQL = `insert into safehousePage4 (pageID, scene, name) values ($1, $2, $3) returning pageID`
const updateNameSQL = `update safehousePage4 as notes
set name = $1
from safehousePages as pages
where notes.pageID = pages.id
  and pages.id = $2
  and pages.safehouseID = $3
  and pages.pageTypeID = 4
returning notes.pageID`
const deletePageSQL = `delete from safehousePages where id = $1 and safehouseID = $2`

export interface SafehouseNotesWrite {
    ok: true
    pageID?: number
}

export interface SafehouseNotesRefusal {
    ok: false
    message: string
}

function sceneRefusal(scene: string): string | null {
    if (typeof scene !== 'string') {
        return NOTES_STROKE_UNREADABLE
    }
    if (Buffer.byteLength(scene, 'utf8') > NOTES_SCENE_MAX_BYTES) {
        return NOTES_STROKE_OVER_CAP
    }
    if (scene === '') {
        return null
    }
    let parsed: unknown
    try {
        parsed = JSON.parse(scene)
    } catch {
        return NOTES_STROKE_UNREADABLE
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return NOTES_STROKE_UNREADABLE
    }
    if (!Array.isArray((parsed as { elements?: unknown }).elements)) {
        return NOTES_STROKE_UNREADABLE
    }
    return null
}

function nameRefusal(name: unknown): string | null {
    if (name === undefined) {
        return null
    }
    if (typeof name !== 'string' || name.length > NOTES_NAME_MAX) {
        return NOTES_NAME_TOO_LONG
    }
    return null
}

async function mintNotesPage(safehouseID: number, scene: string, name: string, index: unknown): Promise<SafehouseNotesWrite | SafehouseNotesRefusal> {
    if (typeof index !== 'number' || !Number.isInteger(index) || index < 0) {
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }

    const storedSheets = await query(countSheetsSQL, safehouseID)
    if (storedSheets.length >= SAFEHOUSE_SHEET_MAX) {
        return { ok: false, message: SAFEHOUSE_SHEET_CAP_MESSAGE }
    }

    await query(shiftIndexSQL, [safehouseID, index])
    const minted = await query(insertPageSQL, [index, safehouseID])
    const id = minted[0]?.id
    if (typeof id !== 'number' || id <= 0) {
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }
    const notes = await query(insertNotesSQL, [id, scene, name])
    if (!notes.length) {
        await query(deletePageSQL, [id, safehouseID])
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }
    return { ok: true, pageID: id }
}

export default async function saveSafehouseNotesScene(
    safehouseID: number,
    pageID: number,
    scene: string,
    index: unknown,
    name?: unknown
): Promise<SafehouseNotesWrite | SafehouseNotesRefusal> {
    const refused = sceneRefusal(scene)
    if (refused) {
        return { ok: false, message: refused }
    }
    const nameRefused = nameRefusal(name)
    if (nameRefused) {
        return { ok: false, message: nameRefused }
    }
    if (!Number.isFinite(pageID)) {
        return { ok: false, message: NOTES_STROKE_MISSING_SAFEHOUSE }
    }

    if (pageID > 0) {
        const updated = await query(updateSceneSQL, [scene, pageID, safehouseID])
        if (!updated.length) {
            return { ok: false, message: NOTES_STROKE_MISSING_SAFEHOUSE }
        }
        return { ok: true }
    }

    return mintNotesPage(safehouseID, scene, notesNameOrEmpty(name), index)
}

export async function saveSafehouseNotesName(
    safehouseID: number,
    pageID: number,
    name: string,
    index: unknown,
    scene: string
): Promise<SafehouseNotesWrite | SafehouseNotesRefusal> {
    if (name.length > NOTES_NAME_MAX) {
        return { ok: false, message: NOTES_NAME_TOO_LONG }
    }
    if (!Number.isFinite(pageID)) {
        return { ok: false, message: NOTES_STROKE_MISSING_SAFEHOUSE }
    }

    if (pageID > 0) {
        const updated = await query(updateNameSQL, [name, pageID, safehouseID])
        if (!updated.length) {
            return { ok: false, message: NOTES_STROKE_MISSING_SAFEHOUSE }
        }
        return { ok: true }
    }

    if (name === '') {
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }
    const refused = sceneRefusal(scene)
    if (refused) {
        return { ok: false, message: refused }
    }
    return mintNotesPage(safehouseID, scene, name, index)
}

export function safehouseNotesScenesWithinCap(pages: unknown[]): boolean {
    for (const page of pages) {
        if (!page || typeof page !== 'object' || (page as { type?: unknown }).type !== 4) {
            continue
        }
        const scene = (page as { scene?: unknown }).scene
        if (typeof scene !== 'string') {
            return false
        }
        if (Buffer.byteLength(scene, 'utf8') > NOTES_SCENE_MAX_BYTES) {
            return false
        }
        if (scene === '') {
            continue
        }
        let parsed: unknown
        try {
            parsed = JSON.parse(scene)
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
