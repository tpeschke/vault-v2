import {
    NOTES_SCENE_MAX_BYTES,
    NOTES_STROKE_MINT_FAILED,
    NOTES_STROKE_MISSING_CLAN,
    NOTES_STROKE_OVER_CAP,
    NOTES_STROKE_UNREADABLE
} from '@vault/common/interfaces/v2/page4/notesScene'
import { CLAN_SHEET_CAP_MESSAGE, CLAN_SHEET_MAX } from '@vault/common/interfaces/clan/clan'
import query from '../../db/database'

const updateSceneSQL = `update clanPage2 as notes
set scene = $1
from clanPages as pages
where notes.pageID = pages.id
  and pages.id = $2
  and pages.clanID = $3
  and pages.pageTypeID = 2
returning notes.pageID`

const countSheetsSQL = `select id from clanPages where clanID = $1`
const shiftIndexSQL = `update clanPages set index = index + 1 where clanID = $1 and index >= $2`
const insertPageSQL = `insert into clanPages (index, pageTypeID, clanID) values ($1, 2, $2) returning id`
const insertNotesSQL = `insert into clanPage2 (pageID, scene) values ($1, $2) returning pageID`
const deletePageSQL = `delete from clanPages where id = $1 and clanID = $2`

export interface ClanNotesWrite {
    ok: true
    pageID?: number
}

export interface ClanNotesRefusal {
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

export default async function saveClanNotesScene(
    clanID: number,
    pageID: number,
    scene: string,
    index: unknown
): Promise<ClanNotesWrite | ClanNotesRefusal> {
    const refused = sceneRefusal(scene)
    if (refused) {
        return { ok: false, message: refused }
    }
    if (!Number.isFinite(pageID)) {
        return { ok: false, message: NOTES_STROKE_MISSING_CLAN }
    }

    if (pageID > 0) {
        const updated = await query(updateSceneSQL, [scene, pageID, clanID])
        if (!updated.length) {
            return { ok: false, message: NOTES_STROKE_MISSING_CLAN }
        }
        return { ok: true }
    }

    if (typeof index !== 'number' || !Number.isInteger(index) || index < 0) {
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }

    const storedSheets = await query(countSheetsSQL, clanID)
    if (storedSheets.length >= CLAN_SHEET_MAX) {
        return { ok: false, message: CLAN_SHEET_CAP_MESSAGE }
    }

    await query(shiftIndexSQL, [clanID, index])
    const minted = await query(insertPageSQL, [index, clanID])
    const id = minted[0]?.id
    if (typeof id !== 'number' || id <= 0) {
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }
    const notes = await query(insertNotesSQL, [id, scene])
    if (!notes.length) {
        await query(deletePageSQL, [id, clanID])
        return { ok: false, message: NOTES_STROKE_MINT_FAILED }
    }
    return { ok: true, pageID: id }
}

export function clanNotesScenesWithinCap(pages: unknown[]): boolean {
    for (const page of pages) {
        if (!page || typeof page !== 'object' || (page as { type?: unknown }).type !== 2) {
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
