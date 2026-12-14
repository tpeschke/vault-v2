export const SHEET_PAGE_MAX = 15

export const SHEET_PAGE_CAP_MESSAGE = 'You can only have 15 pages per character sheet.'

export function sheetPageCount(pages: { type: number }[]): number {
    return pages.filter(page => page.type >= 1 && page.type <= 4).length
}
