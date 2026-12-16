import type { BinaryFiles } from '@excalidraw/excalidraw/types'
import type { ExcalidrawElement, ExcalidrawFrameLikeElement } from '@excalidraw/excalidraw/element/types'
import { NOTES_SCENE_MAX_BYTES } from '@vault/common/interfaces/v2/page4/notesScene'
import { loadExcalidraw } from '../v2/pageTypes/pageType4/excalidrawLazy'

export const CLAN_SIGIL_FRAME_ID = 'clan-sigil-frame'

export const SIGIL_OVER_CAP_MESSAGE = 'Sigil is limited to 100 MB'

type ConvertToExcalidrawElements = Awaited<ReturnType<typeof loadExcalidraw>>['convertToExcalidrawElements']
type ExportToBlob = Awaited<ReturnType<typeof loadExcalidraw>>['exportToBlob']

let convertToExcalidrawElements: ConvertToExcalidrawElements | null = null
let exportToBlob: ExportToBlob | null = null

/** Load Excalidraw helpers before sync guide-frame construction. */
export async function ensureSigilExcalidraw(): Promise<void> {
    const mod = await loadExcalidraw()
    convertToExcalidrawElements = mod.convertToExcalidrawElements
    exportToBlob = mod.exportToBlob
}

interface AcceptedScene {
    elements: readonly ExcalidrawElement[]
    files: BinaryFiles
    scene: string
}

export function readSigilScene(scene: string): { elements: readonly ExcalidrawElement[], files: BinaryFiles } {
    if (scene === '') {
        return { elements: [], files: {} }
    }
    try {
        const parsed = JSON.parse(scene) as { elements?: unknown, files?: BinaryFiles }
        const elements = Array.isArray(parsed.elements) ? parsed.elements as ExcalidrawElement[] : []
        const files = parsed.files && typeof parsed.files === 'object' ? parsed.files : {}
        return { elements, files }
    } catch {
        return { elements: [], files: {} }
    }
}

export function persistedSigilScene(elements: readonly ExcalidrawElement[], files: BinaryFiles): AcceptedScene {
    const live = elements.filter(element => !element.isDeleted)
    const drawable = live.filter(element => element.id !== CLAN_SIGIL_FRAME_ID)
    if (drawable.length === 0) {
        return { elements: live, files: {}, scene: '' }
    }
    const referenced = new Set<string>()
    for (const element of live) {
        if ('fileId' in element && typeof element.fileId === 'string' && element.fileId) {
            referenced.add(element.fileId)
        }
    }
    const kept: BinaryFiles = {}
    for (const id of referenced) {
        const file = files[id as keyof BinaryFiles]
        if (file) {
            kept[id as keyof BinaryFiles] = file
        }
    }
    return {
        elements: live,
        files: kept,
        scene: JSON.stringify({ elements: live, files: kept })
    }
}

export function utf8Bytes(value: string): number {
    return new TextEncoder().encode(value).length
}

export function sigilOverCap(scene: string): boolean {
    return utf8Bytes(scene) > NOTES_SCENE_MAX_BYTES
}

function isFrame(element: ExcalidrawElement): element is ExcalidrawFrameLikeElement {
    return element.type === 'frame' || element.type === 'magicframe'
}

export function findSigilFrame(elements: readonly ExcalidrawElement[]): ExcalidrawFrameLikeElement | null {
    const byId = elements.find(element => !element.isDeleted && element.id === CLAN_SIGIL_FRAME_ID)
    if (byId && isFrame(byId)) {
        return byId
    }
    const any = elements.find(element => !element.isDeleted && isFrame(element))
    return any && isFrame(any) ? any : null
}

function buildGuideFrame(size: number): ExcalidrawFrameLikeElement {
    if (!convertToExcalidrawElements) {
        throw new Error('Excalidraw is not loaded yet')
    }
    const [frame] = convertToExcalidrawElements(
        [{
            type: 'frame',
            id: CLAN_SIGIL_FRAME_ID,
            x: 0,
            y: 0,
            width: size,
            height: size,
            children: [],
            strokeStyle: 'dashed',
            locked: true
        }],
        { regenerateIds: false }
    )
    if (!frame || !isFrame(frame)) {
        throw new Error('Could not build the Sigil guide frame.')
    }
    return {
        ...frame,
        id: CLAN_SIGIL_FRAME_ID,
        width: size,
        height: size,
        x: 0,
        y: 0,
        strokeStyle: 'dashed',
        locked: true,
        name: null
    }
}

/** Ensure the locked dashed guide frame exists at the Sigil box size. */
export function withGuideFrame(
    elements: readonly ExcalidrawElement[],
    size: number
): ExcalidrawElement[] {
    const side = Math.max(1, Math.round(size))
    const others = elements.filter(element => element.id !== CLAN_SIGIL_FRAME_ID && !isFrame(element))
    const guide = buildGuideFrame(side)
    return [...others, guide]
}

export async function exportSigilPreview(
    scene: string
): Promise<string | null> {
    await ensureSigilExcalidraw()
    if (!exportToBlob) {
        throw new Error('Excalidraw is not loaded yet')
    }
    const { elements, files } = readSigilScene(scene)
    if (scene === '') {
        return null
    }
    const live = elements.filter(element => !element.isDeleted)
    const drawable = live.filter(element => element.id !== CLAN_SIGIL_FRAME_ID && !isFrame(element))
    if (drawable.length === 0) {
        return null
    }
    const frame = findSigilFrame(live)
    if (!frame) {
        return null
    }
    const blob = await exportToBlob({
        elements: live,
        files,
        exportingFrame: frame,
        exportPadding: 0,
        mimeType: 'image/png',
        appState: {
            exportBackground: true,
            viewBackgroundColor: '#ffffff',
            exportWithDarkMode: false,
            exportEmbedScene: false
        }
    })
    return URL.createObjectURL(blob)
}
