import { ClanPage } from '@vault/common/interfaces/clan/clan'
import { SafehousePage } from '@vault/common/interfaces/safehouse/safehouse'
import { PageV2 } from '@vault/common/interfaces/v2/pageTypes'

export interface SheetQuickNavRow {
    key: string
    label: string
    targetId?: string
}

export type LinkedSheetPages<Page> = Page[] | 'failed'

function presentName(value: string | undefined): string {
    return (value ?? '').trim()
}

function ownedLabel(owner: string, typeName: string): string {
    return owner ? `${owner} ${typeName}` : typeName
}

function notesLabel(notesName: string | undefined, owner: string): string {
    const label = presentName(notesName)
    return label || ownedLabel(owner, 'Notes')
}

export function safehouseSheetQuickNavRows(
    pages: SafehousePage[],
    targetId: (pageID: number) => string,
    keyPrefix: string
): SheetQuickNavRow[] {
    let owner = ''
    let sawOwner = false
    const rows: SheetQuickNavRow[] = []
    for (const page of pages) {
        if (page.type === 1) {
            owner = presentName(page.name)
            sawOwner = true
            rows.push({
                key: `${keyPrefix}-${page.pageID}`,
                label: ownedLabel(owner, 'Functions'),
                targetId: targetId(page.pageID)
            })
            continue
        }
        if (page.type !== 2 && page.type !== 3 && page.type !== 4) {
            continue
        }
        const typeName = page.type === 2 ? 'Damage Healing' : page.type === 3 ? 'Stress Healing' : 'Notes'
        const label = page.type === 4
            ? notesLabel(page.name, sawOwner ? owner : '')
            : ownedLabel(sawOwner ? owner : '', typeName)
        rows.push({
            key: `${keyPrefix}-${page.pageID}`,
            label,
            targetId: targetId(page.pageID)
        })
    }
    return rows
}

export function clanSheetQuickNavRows(
    pages: ClanPage[],
    targetId: (pageID: number) => string,
    keyPrefix: string
): SheetQuickNavRow[] {
    let owner = ''
    let sawOwner = false
    const rows: SheetQuickNavRow[] = []
    for (const page of pages) {
        if (page.type === 1) {
            owner = presentName(page.name)
            sawOwner = true
            rows.push({
                key: `${keyPrefix}-${page.pageID}`,
                label: ownedLabel(owner, 'Clan'),
                targetId: targetId(page.pageID)
            })
            continue
        }
        if (page.type !== 2) {
            continue
        }
        rows.push({
            key: `${keyPrefix}-${page.pageID}`,
            label: notesLabel(page.name, sawOwner ? owner : ''),
            targetId: targetId(page.pageID)
        })
    }
    return rows
}

export function characterSheetQuickNavRows(
    pages: PageV2[],
    linkedSafehouses: Record<number, LinkedSheetPages<SafehousePage> | undefined>,
    linkedClans: Record<number, LinkedSheetPages<ClanPage> | undefined>,
    includeLinks: boolean
): SheetQuickNavRow[] {
    let owner = ''
    let sawOwner = false
    const rows: SheetQuickNavRow[] = []
    for (const page of pages) {
        if (page.type === 1) {
            owner = presentName(page.generalInfo.name)
            sawOwner = true
            rows.push({
                key: `sheet-${page.pageID}`,
                label: ownedLabel(owner, 'Main Info'),
                targetId: `sheet-${page.pageID}`
            })
            continue
        }
        if (page.type === 2 || page.type === 3 || page.type === 4) {
            const typeName = page.type === 2 ? 'Skills & Abilities' : page.type === 3 ? 'NPCs & Equipment' : 'Notes'
            const label = page.type === 4
                ? notesLabel(page.name, sawOwner ? owner : '')
                : ownedLabel(sawOwner ? owner : '', typeName)
            rows.push({
                key: `sheet-${page.pageID}`,
                label,
                targetId: `sheet-${page.pageID}`
            })
            continue
        }
        if (!includeLinks || (page.type !== 5 && page.type !== 6)) {
            continue
        }
        if (page.type === 5) {
            const linked = linkedSafehouses[page.safehouseID]
            if (linked === 'failed') {
                continue
            }
            if (!linked) {
                rows.push({ key: `safehouse-${page.pageID}-temporary`, label: 'Temporary' })
                continue
            }
            rows.push(...safehouseSheetQuickNavRows(
                linked,
                pageID => `linked-safehouse-${page.safehouseID}-sheet-${pageID}`,
                `safehouse-${page.pageID}`
            ))
            continue
        }
        const linked = linkedClans[page.clanID]
        if (linked === 'failed') {
            continue
        }
        if (!linked) {
            rows.push({ key: `clan-${page.pageID}-temporary`, label: 'Temporary' })
            continue
        }
        rows.push(...clanSheetQuickNavRows(
            linked,
            pageID => `linked-clan-${page.clanID}-sheet-${pageID}`,
            `clan-${page.pageID}`
        ))
    }
    return rows
}
