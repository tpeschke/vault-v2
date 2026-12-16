/**
 * Build-time stub for @excalidraw/mermaid-to-excalidraw.
 * Excalidraw loads Mermaid only for its unused text-to-diagram toolbar;
 * bundling Mermaid (~100MB) OOMs low-RAM server builds. Notes/Sigil never use it.
 */
export async function parseMermaidToExcalidraw(_definition: string): Promise<{
    elements: unknown[]
    files?: Record<string, unknown>
}> {
    return { elements: [], files: {} }
}
