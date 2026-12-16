import { lazy } from 'react'

type ExcalidrawModule = typeof import('@excalidraw/excalidraw')

let modulePromise: Promise<ExcalidrawModule> | null = null
let loaded: ExcalidrawModule | null = null

/** Single shared dynamic import so Notes and Sigil share one Excalidraw chunk. */
export function loadExcalidraw(): Promise<ExcalidrawModule> {
    if (!modulePromise) {
        modulePromise = Promise.all([
            import('@excalidraw/excalidraw'),
            import('@excalidraw/excalidraw/index.css')
        ]).then(([mod]) => {
            loaded = mod
            return mod
        })
    }
    return modulePromise
}

export function captureUpdateNever() {
    if (!loaded) {
        throw new Error('Excalidraw is not loaded yet')
    }
    return loaded.CaptureUpdateAction.NEVER
}

export const LazyExcalidraw = lazy(() =>
    loadExcalidraw().then(mod => ({ default: mod.Excalidraw }))
)
