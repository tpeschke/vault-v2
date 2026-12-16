import '@excalidraw/excalidraw/index.css'
import './ClanSigilModal.css'
import { CaptureUpdateAction, Excalidraw } from '@excalidraw/excalidraw'
import type { AppState, BinaryFiles, ExcalidrawImperativeAPI, NormalizedZoomValue } from '@excalidraw/excalidraw/types'
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import {
    findSigilFrame,
    persistedSigilScene,
    readSigilScene,
    SIGIL_OVER_CAP_MESSAGE,
    sigilOverCap,
    withGuideFrame
} from './clanSigilScene'

interface Props {
    scene: string
    frameSize: number
    onCancel: () => void
    onSave: (scene: string) => void
}

const SIGIL_UI_OPTIONS = {
    canvasActions: {
        loadScene: false,
        export: false as const,
        saveToActiveFile: false,
        saveAsImage: false
    }
}

const ZOOM_EPSILON = 0.0001
const SCROLL_EPSILON = 0.5
/** ~1s at 60fps; Excalidraw can report width/height 0 until layout settles (#7365). */
const SIZE_WAIT_ATTEMPTS = 60

function zoomOne() {
    return { value: 1 as NormalizedZoomValue }
}

/** Excalidraw `centerScrollOn` at zoom 1 with no canvas offsets (0.18.1 scene/scroll). */
function scrollToCenterFrame(
    frame: { x: number; y: number; width: number; height: number },
    viewport: { width: number; height: number }
) {
    const centerX = frame.x + frame.width / 2
    const centerY = frame.y + frame.height / 2
    return {
        scrollX: viewport.width / 2 - centerX,
        scrollY: viewport.height / 2 - centerY
    }
}

export default function ClanSigilModal({ scene, frameSize, onCancel, onSave }: Props) {
    const loaded = useMemo(() => {
        const parsed = readSigilScene(scene)
        return {
            elements: withGuideFrame(parsed.elements, frameSize),
            files: parsed.files
        }
    }, [scene, frameSize])

    const [initialData] = useState(() => ({
        elements: loaded.elements,
        files: loaded.files,
        appState: {
            zoom: zoomOne(),
            scrollX: 0,
            scrollY: 0
        }
    }))

    const boardRef = useRef<HTMLDivElement | null>(null)
    const apiRef = useRef<ExcalidrawImperativeAPI | null>(null)
    const lockRef = useRef({ scrollX: 0, scrollY: 0, captured: false })
    const frameSizeRef = useRef(frameSize)
    frameSizeRef.current = frameSize
    const enforcingRef = useRef(false)
    const centeredRef = useRef(false)
    const centeringRef = useRef(false)
    const sizeWaitRafRef = useRef<number | null>(null)

    useEffect(() => {
        const board = boardRef.current
        if (!board) {
            return
        }
        const onWheel = (event: WheelEvent) => {
            event.stopPropagation()
            if (event.ctrlKey || event.metaKey) {
                event.preventDefault()
            }
        }
        board.addEventListener('wheel', onWheel, { capture: true, passive: false })
        return () => board.removeEventListener('wheel', onWheel, true)
    }, [])

    useEffect(() => {
        return () => {
            if (sizeWaitRafRef.current != null) {
                cancelAnimationFrame(sizeWaitRafRef.current)
                sizeWaitRafRef.current = null
            }
        }
    }, [])

    const applyCenteredLock = useCallback((api: ExcalidrawImperativeAPI) => {
        const frame = findSigilFrame(api.getSceneElements())
        if (!frame) {
            lockRef.current = { scrollX: 0, scrollY: 0, captured: true }
            centeringRef.current = false
            centeredRef.current = true
            return
        }
        // Compute center scroll and updateScene — do not scrollToContent then read
        // getAppState (React setState is async; that re-locks (0,0)).
        centeringRef.current = true
        const state = api.getAppState()
        const { scrollX, scrollY } = scrollToCenterFrame(frame, {
            width: state.width,
            height: state.height
        })
        api.updateScene({
            appState: {
                zoom: zoomOne(),
                scrollX,
                scrollY
            },
            captureUpdate: CaptureUpdateAction.NEVER
        })
        lockRef.current = { scrollX, scrollY, captured: true }
        centeringRef.current = false
        centeredRef.current = true
    }, [])

    const waitThenCenter = useCallback((api: ExcalidrawImperativeAPI, attempt: number) => {
        if (centeredRef.current) {
            return
        }
        const { width, height } = api.getAppState()
        if (width > 0 && height > 0) {
            if (typeof api.refresh === 'function') {
                api.refresh()
            }
            applyCenteredLock(api)
            return
        }
        if (attempt >= SIZE_WAIT_ATTEMPTS) {
            applyCenteredLock(api)
            return
        }
        sizeWaitRafRef.current = requestAnimationFrame(() => {
            waitThenCenter(api, attempt + 1)
        })
    }, [applyCenteredLock])

    const onApi = useCallback((api: ExcalidrawImperativeAPI) => {
        apiRef.current = api
        if (centeredRef.current) {
            return
        }
        // Defer pan-lock until layout-ready computed center (do not lock (0,0)).
        centeringRef.current = true
        lockRef.current = { scrollX: 0, scrollY: 0, captured: false }
        if (sizeWaitRafRef.current != null) {
            cancelAnimationFrame(sizeWaitRafRef.current)
            sizeWaitRafRef.current = null
        }
        waitThenCenter(api, 0)
    }, [waitThenCenter])

    const enforceGuide = useCallback((elements: readonly ExcalidrawElement[], files: BinaryFiles) => {
        const api = apiRef.current
        if (!api || enforcingRef.current) {
            return
        }
        const next = withGuideFrame(elements, frameSizeRef.current)
        const same =
            next.length === elements.length
            && next.every((element, index) => {
                const prior = elements[index]
                return prior
                    && element.id === prior.id
                    && element.locked === prior.locked
                    && element.width === prior.width
                    && element.height === prior.height
                    && element.x === prior.x
                    && element.y === prior.y
                    && ('strokeStyle' in element ? element.strokeStyle === (prior as ExcalidrawElement & { strokeStyle?: string }).strokeStyle : true)
            })
        if (same) {
            return
        }
        enforcingRef.current = true
        api.updateScene({
            elements: next,
            captureUpdate: CaptureUpdateAction.NEVER
        })
        const fileList = Object.values(files)
        if (fileList.length) {
            api.addFiles(fileList)
        }
        window.setTimeout(() => {
            enforcingRef.current = false
        }, 0)
    }, [])

    const onScrollChange = useCallback((scrollX: number, scrollY: number, zoom: { value: number }) => {
        const api = apiRef.current
        // Ignore while waiting for size or applying center scroll so (0,0) is not locked final.
        if (!api || centeringRef.current || !centeredRef.current) {
            return
        }
        const lock = lockRef.current
        if (!lock.captured) {
            return
        }
        const zoomOff = Math.abs(zoom.value - 1) > ZOOM_EPSILON
        const scrollOff = Math.abs(scrollX - lock.scrollX) > SCROLL_EPSILON || Math.abs(scrollY - lock.scrollY) > SCROLL_EPSILON
        if (!zoomOff && !scrollOff) {
            return
        }
        api.updateScene({
            appState: {
                zoom: zoomOne(),
                scrollX: lock.scrollX,
                scrollY: lock.scrollY
            },
            captureUpdate: CaptureUpdateAction.NEVER
        })
    }, [])

    const onChange = useCallback((elements: readonly ExcalidrawElement[], appState: AppState, files: BinaryFiles) => {
        if (appState.newElement || appState.resizingElement || appState.multiElement || appState.selectedElementsAreBeingDragged || appState.editingTextElement) {
            return
        }
        if (enforcingRef.current) {
            return
        }
        enforceGuide(elements, files)
    }, [enforceGuide])

    function handleSave() {
        const api = apiRef.current
        if (!api) {
            return
        }
        const elements = withGuideFrame(api.getSceneElements(), frameSizeRef.current)
        const next = persistedSigilScene(elements, api.getFiles())
        if (sigilOverCap(next.scene)) {
            toast.error(SIGIL_OVER_CAP_MESSAGE, { autoClose: false })
            return
        }
        onSave(next.scene)
    }

    return (
        <div className="clan-sigil-modal-backdrop" role="presentation" onMouseDown={event => {
            if (event.target === event.currentTarget) {
                onCancel()
            }
        }}>
            <div className="clan-sigil-modal" role="dialog" aria-label="Edit Sigil">
                <div className="clan-sigil-modal-header">
                    <strong>Sigil</strong>
                    <div className="clan-sigil-modal-actions">
                        <button type="button" onClick={onCancel}>Cancel</button>
                        <button type="button" onClick={handleSave}>Save</button>
                    </div>
                </div>
                <div className="clan-sigil-modal-board notes-editable" ref={boardRef}>
                    <div className="notes-editor">
                        <Excalidraw
                            excalidrawAPI={onApi}
                            initialData={initialData}
                            theme="light"
                            aiEnabled={false}
                            viewModeEnabled={false}
                            UIOptions={SIGIL_UI_OPTIONS}
                            onChange={onChange}
                            onScrollChange={onScrollChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
