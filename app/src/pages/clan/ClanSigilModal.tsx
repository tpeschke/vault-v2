import './ClanSigilModal.css'
import type { AppState, BinaryFiles, ExcalidrawImperativeAPI, NormalizedZoomValue } from '@excalidraw/excalidraw/types'
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'
import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { captureUpdateNever, LazyExcalidraw } from '../v2/pageTypes/pageType4/excalidrawLazy'
import {
    ensureSigilExcalidraw,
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
/** Wait for async initialData / guide frame (excalidrawAPI fires in constructor before scene load). */
const FRAME_WAIT_ATTEMPTS = 120

function zoomOne() {
    return { value: 1 as NormalizedZoomValue }
}

/** Guide frame visible with label; children not clipped in the modal (sheet still crops). */
const SIGIL_FRAME_RENDERING = {
    enabled: true,
    name: true,
    outline: true,
    clip: false
} as const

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
    const [excalidrawReady, setExcalidrawReady] = useState(false)

    useEffect(() => {
        let cancelled = false
        void ensureSigilExcalidraw().then(() => {
            if (!cancelled) {
                setExcalidrawReady(true)
            }
        })
        return () => {
            cancelled = true
        }
    }, [])

    const loaded = useMemo(() => {
        if (!excalidrawReady) {
            return { elements: [] as ExcalidrawElement[], files: {} as BinaryFiles }
        }
        const parsed = readSigilScene(scene)
        return {
            elements: withGuideFrame(parsed.elements, frameSize),
            files: parsed.files
        }
    }, [scene, frameSize, excalidrawReady])

    const boardRef = useRef<HTMLDivElement | null>(null)
    const apiRef = useRef<ExcalidrawImperativeAPI | null>(null)
    const lockRef = useRef({ scrollX: 0, scrollY: 0, captured: false })
    const frameSizeRef = useRef(frameSize)
    frameSizeRef.current = frameSize
    const enforcingRef = useRef(false)
    const centeredRef = useRef(false)
    const centeringRef = useRef(false)
    const waitRafRef = useRef<number | null>(null)
    const boardSizeRef = useRef<{ width: number; height: number } | null>(null)

    const [boardSize, setBoardSize] = useState<{ width: number; height: number } | null>(null)

    const frameSide = Math.max(1, Math.round(frameSize))
    const centerScroll = useMemo(() => {
        if (!boardSize) {
            return { scrollX: 0, scrollY: 0 }
        }
        return scrollToCenterFrame(
            { x: 0, y: 0, width: frameSide, height: frameSide },
            boardSize
        )
    }, [boardSize, frameSide])

    const initialData = useMemo(() => {
        if (!boardSize) {
            return null
        }
        return {
            elements: loaded.elements,
            files: loaded.files,
            appState: {
                zoom: zoomOne(),
                scrollX: centerScroll.scrollX,
                scrollY: centerScroll.scrollY,
                frameRendering: { ...SIGIL_FRAME_RENDERING }
            }
        }
    }, [boardSize, loaded, centerScroll])

    useLayoutEffect(() => {
        const board = boardRef.current
        if (!board) {
            return
        }
        let cancelled = false
        let raf = 0
        const measure = () => {
            if (cancelled || boardSizeRef.current) {
                return
            }
            const rect = board.getBoundingClientRect()
            if (rect.width > 0 && rect.height > 0) {
                const size = { width: rect.width, height: rect.height }
                boardSizeRef.current = size
                lockRef.current = {
                    scrollX: size.width / 2 - frameSide / 2,
                    scrollY: size.height / 2 - frameSide / 2,
                    captured: true
                }
                centeredRef.current = true
                setBoardSize(size)
                return
            }
            raf = requestAnimationFrame(measure)
        }
        measure()
        return () => {
            cancelled = true
            cancelAnimationFrame(raf)
        }
    }, [frameSide])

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
            if (waitRafRef.current != null) {
                cancelAnimationFrame(waitRafRef.current)
                waitRafRef.current = null
            }
        }
    }, [])

    const applyCenteredLock = useCallback((api: ExcalidrawImperativeAPI) => {
        const frame = findSigilFrame(api.getSceneElements())
        if (!frame) {
            // Do not treat missing frame as done — initialData may not be loaded yet.
            return false
        }
        const board = boardRef.current?.getBoundingClientRect()
        const viewport = board && board.width > 0 && board.height > 0
            ? { width: board.width, height: board.height }
            : boardSizeRef.current
        if (!viewport || viewport.width <= 0 || viewport.height <= 0) {
            return false
        }
        centeringRef.current = true
        const { scrollX, scrollY } = scrollToCenterFrame(frame, viewport)
        api.updateScene({
            appState: {
                zoom: zoomOne(),
                scrollX,
                scrollY,
                frameRendering: { ...SIGIL_FRAME_RENDERING }
            },
            captureUpdate: captureUpdateNever()
        })
        lockRef.current = { scrollX, scrollY, captured: true }
        centeringRef.current = false
        centeredRef.current = true
        return true
    }, [])

    const waitForFrameThenCenter = useCallback((api: ExcalidrawImperativeAPI, attempt: number) => {
        if (applyCenteredLock(api)) {
            return
        }
        if (attempt >= FRAME_WAIT_ATTEMPTS) {
            return
        }
        waitRafRef.current = requestAnimationFrame(() => {
            waitForFrameThenCenter(api, attempt + 1)
        })
    }, [applyCenteredLock])

    const onApi = useCallback((api: ExcalidrawImperativeAPI) => {
        apiRef.current = api
        // API is handed out in the constructor before async initialData; wait for the guide frame.
        if (waitRafRef.current != null) {
            cancelAnimationFrame(waitRafRef.current)
            waitRafRef.current = null
        }
        waitForFrameThenCenter(api, 0)
    }, [waitForFrameThenCenter])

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
            captureUpdate: captureUpdateNever()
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
        if (!api || centeringRef.current || !lockRef.current.captured) {
            return
        }
        const lock = lockRef.current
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
            captureUpdate: captureUpdateNever()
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
                        {excalidrawReady && initialData ? (
                            <Suspense fallback={null}>
                                <LazyExcalidraw
                                    excalidrawAPI={onApi}
                                    initialData={initialData}
                                    theme="light"
                                    aiEnabled={false}
                                    viewModeEnabled={false}
                                    UIOptions={SIGIL_UI_OPTIONS}
                                    onChange={onChange}
                                    onScrollChange={onScrollChange}
                                />
                            </Suspense>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    )
}
