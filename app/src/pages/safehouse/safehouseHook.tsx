import axios from 'axios'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
    isSafehouseHealingCell,
    isSafehouseStressHealingCell,
    SAFEHOUSE_INCOME_CAP,
    SAFEHOUSE_SECTION_CAPS,
    SAFEHOUSE_SHEET_CAP_MESSAGE,
    SAFEHOUSE_SHEET_MAX,
    SAFEHOUSE_STRESS_RESOURCES_CAP,
    Safehouse,
    SafehouseFieldAttribute,
    SafehouseFunctionRow,
    SafehouseHealingRow,
    SafehouseHomeInfo,
    SafehouseIncomeRow,
    SafehouseNumber,
    SafehousePage,
    SafehousePage1,
    SafehousePage2,
    SafehousePage3,
    SafehousePage4,
    SafehouseSection,
    SafehouseStressResourceRow,
    emptyPage1,
    emptyPage2,
    emptyPage3,
    emptyPage4
} from '@vault/common/interfaces/safehouse/safehouse'
import { NOTES_STROKE_NO_RESPONSE } from '@vault/common/interfaces/v2/page4/notesScene'
import { safehouseApiURL } from '../../frontend-config'
import { cacheSafehouse, SafehouseCacheMap } from '../../redux/slices/characterCacheSlice'
import { updateSafehouseCatalogInfo, updateSafehouseCatalogName } from '../../redux/slices/usersCharactersSlice'
import makeTempID from '../../utilities/makeTempId'

export interface SafehouseUpdates {
    setHeader: (pageID: number, field: 'name' | 'location' | 'cRankLimit', value: string | SafehouseNumber) => void,
    commitFunction: (pageID: number, section: SafehouseSection, index: number, next: SafehouseFunctionRow) => void,
    insertFunction: (pageID: number, section: SafehouseSection, row: SafehouseFunctionRow) => void,
    blurFunctionCell: (pageID: number, section: SafehouseSection, row: SafehouseFunctionRow, field: 'name' | 'rank' | 'space' | 'notes') => void,
    toggleFunctionR: (pageID: number, section: SafehouseSection, index: number, row: SafehouseFunctionRow) => void,
    setFooter: (pageID: number, field: 'wealth' | 'spaceLimit' | 'wear', value: SafehouseNumber) => void,
    blurFooter: (pageID: number, field: 'wealth' | 'spaceLimit' | 'wear', value: SafehouseNumber) => void,
    setDamage: (pageID: number, field: 'npcs' | 'resources', value: string) => void,
    blurDamage: (pageID: number, field: 'npcs' | 'resources', value: string) => void,
    setHealingRow: (pageID: number, index: number, column: number, value: string) => void,
    blurHealingRow: (pageID: number, index: number, column: number, value: string) => void,
    setStress: (pageID: number, field: 'itemTreasury', value: string) => void,
    blurStress: (pageID: number, field: 'itemTreasury', value: string) => void,
    setStressHealingRow: (pageID: number, index: number, column: number, value: string) => void,
    blurStressHealingRow: (pageID: number, index: number, column: number, value: string) => void,
    commitStressResource: (pageID: number, index: number, next: SafehouseStressResourceRow) => void,
    insertStressResource: (pageID: number, row: SafehouseStressResourceRow) => void,
    blurStressResource: (pageID: number, row: SafehouseStressResourceRow) => void,
    commitIncome: (pageID: number, index: number, next: SafehouseIncomeRow) => void,
    insertIncome: (pageID: number, row: SafehouseIncomeRow) => void,
    blurIncomeCell: (pageID: number, row: SafehouseIncomeRow, field: 'source' | 'amount' | 'lastAccounting') => void,
    addPageAfter: (index: number) => void,
    addDamageHealingAfter: (index: number) => void,
    addStressHealingAfter: (index: number) => void,
    addNotesAfter: (index: number) => void,
    removePageAt: (index: number) => void,
    swapWithNext: (index: number) => void,
    moveToTop: (index: number) => void,
    moveToBottom: (index: number) => void,
    updateNotesScene: (pageID: number, scene: string) => void,
    persistNotesScene: (pageID: number, scene: string, key?: string) => void,
    updateNotesName: (pageID: number, name: string, key?: string) => void,
    persistNotesName: (pageID: number, name: string, key?: string) => void
}

function firstType1(safehouse: Safehouse): SafehousePage1 | undefined {
    return safehouse.pages.find((page): page is SafehousePage1 => page.type === 1)
}

function catalogName(name: string): string {
    return name.trim() ? name : 'New Safehouse'
}

function catalogFrom(safehouse: Safehouse): SafehouseHomeInfo {
    const type1 = safehouse.pages.filter((page): page is SafehousePage1 => page.type === 1)
    const first = type1[0]
    return {
        id: safehouse.id,
        name: first && first.name.trim() ? first.name : 'New Safehouse',
        otherPageType1Names: type1.slice(1).map(page => page.name)
    }
}

function rowIsEmpty(row: { name: string, rank: SafehouseNumber, r: boolean, space: SafehouseNumber, notes: string }) {
    return row.name === '' && row.rank === '' && row.space === '' && row.notes === '' && !row.r
}

function filledHealing(rows: SafehouseHealingRow[]): SafehouseHealingRow[] {
    const byPair = new Map(rows.map(row => [`${row.index}:${row.column}`, row]))
    const cells: SafehouseHealingRow[] = []
    for (let index = 0; index <= 34; index++) {
        for (let column = 0; column <= 4; column++) {
            if (!isSafehouseHealingCell(index, column)) {
                continue
            }
            const row = byPair.get(`${index}:${column}`)
            cells.push(row ? { id: row.id, index, column, value: row.value } : { id: 0, index, column, value: '' })
        }
    }
    return cells
}

function filledStressHealing(rows: SafehouseHealingRow[]): SafehouseHealingRow[] {
    const byPair = new Map(rows.map(row => [`${row.index}:${row.column}`, row]))
    const cells: SafehouseHealingRow[] = []
    for (let index = 0; index <= 34; index++) {
        for (let column = 0; column <= 4; column++) {
            if (!isSafehouseStressHealingCell(index, column)) {
                continue
            }
            const row = byPair.get(`${index}:${column}`)
            cells.push(row ? { id: row.id, index, column, value: row.value } : { id: 0, index, column, value: '' })
        }
    }
    return cells
}

function incomeIsEmpty(row: { source: string, amount: string, lastAccounting: string }) {
    return row.source === '' && row.amount === '' && row.lastAccounting === ''
}

function stressResourceIsEmpty(row: { value: string }) {
    return row.value === ''
}

function findPage2(safehouse: Safehouse | null, pageID: number): SafehousePage2 | undefined {
    return safehouse?.pages.find((page): page is SafehousePage2 => page.type === 2 && page.pageID === pageID)
}

function findPage3(safehouse: Safehouse | null, pageID: number): SafehousePage3 | undefined {
    return safehouse?.pages.find((page): page is SafehousePage3 => page.type === 3 && page.pageID === pageID)
}

function sameNotesPage(page: SafehousePage4, pageID: number, key?: string): boolean {
    return key ? page.key === key : page.pageID === pageID
}

function findNotesPage(safehouse: Safehouse | null, pageID: number, key?: string): SafehousePage4 | undefined {
    return safehouse?.pages.find((page): page is SafehousePage4 => page.type === 4 && sameNotesPage(page, pageID, key))
}

function updateNotesSceneState(safehouse: Safehouse, pageID: number, scene: string, key?: string): Safehouse {
    return {
        ...safehouse,
        pages: safehouse.pages.map(page => {
            if (page.type === 4 && sameNotesPage(page, pageID, key)) {
                return { ...page, scene }
            }
            return page
        })
    }
}

function updateNotesNameState(safehouse: Safehouse, pageID: number, name: string, key?: string): Safehouse {
    return {
        ...safehouse,
        pages: safehouse.pages.map(page => {
            if (page.type === 4 && sameNotesPage(page, pageID, key)) {
                return { ...page, name }
            }
            return page
        })
    }
}

function replaceNotesPageID(safehouse: Safehouse, tempPageID: number, key: string | undefined, pageID: number, scene: string, index: number, name = ''): Safehouse {
    const pages = safehouse.pages.slice()
    const found = pages.findIndex(page => page.type === 4 && sameNotesPage(page, tempPageID, key))
    if (found >= 0) {
        const page = pages[found]
        if (page.type === 4) {
            pages[found] = { ...page, pageID, scene }
        }
        return { ...safehouse, pages }
    }
    const at = Math.min(Math.max(index, 0), pages.length)
    pages.splice(at, 0, { type: 4, pageID, scene, name, ...(key ? { key } : {}) })
    return { ...safehouse, pages }
}

function mapPage2(safehouse: Safehouse, pageID: number, mapper: (page: SafehousePage2) => SafehousePage2): Safehouse {
    return {
        ...safehouse,
        pages: safehouse.pages.map(page => page.type === 2 && page.pageID === pageID ? mapper(page) : page)
    }
}

function mapPage3(safehouse: Safehouse, pageID: number, mapper: (page: SafehousePage3) => SafehousePage3): Safehouse {
    return {
        ...safehouse,
        pages: safehouse.pages.map(page => page.type === 3 && page.pageID === pageID ? mapper(page) : page)
    }
}

function mapPage(safehouse: Safehouse, pageID: number, mapper: (page: SafehousePage1) => SafehousePage1): Safehouse {
    return {
        ...safehouse,
        pages: safehouse.pages.map(page => page.type === 1 && page.pageID === pageID ? mapper(page) : page)
    }
}

function findPage(safehouse: Safehouse | null, pageID: number): SafehousePage1 | undefined {
    return safehouse?.pages.find((page): page is SafehousePage1 => page.type === 1 && page.pageID === pageID)
}

function blankSafehouse(): Safehouse {
    return {
        id: 0,
        name: 'New Safehouse',
        ownsThisSafehouse: false,
        pages: [emptyPage1(0), emptyPage2(-1), emptyPage3(-2)]
    }
}

function failureMessage(error: unknown): string {
    if (axios.isAxiosError(error) && typeof error.response?.data?.message === 'string') {
        return error.response.data.message
    }
    return 'Save failed'
}

export default function safehouseHook(pathname: string, isEditing: boolean, blank: boolean, options?: { embedded?: boolean }) {
    const embedded = !!options?.embedded
    const [safehouse, setSafehouse] = useState<Safehouse | null>(null)
    const [loadFailed, setLoadFailed] = useState(false)
    const [snapshot, setSnapshot] = useState<Safehouse | null>(null)
    const [saving, setSaving] = useState(false)
    const [inFlight, setInFlight] = useState(0)
    const [notesEpoch, setNotesEpoch] = useState(0)
    const safehouseRef = useRef<Safehouse | null>(null)
    const snapshotRef = useRef<Safehouse | null>(null)
    const tempPageID = useRef(0)

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const cache: SafehouseCacheMap = useSelector((state: { charactersCache: { characterCache: { safehouse: SafehouseCacheMap } } }) => state.charactersCache.characterCache.safehouse)

    function capture(data: Safehouse) {
        const next = structuredClone(data)
        const snap = structuredClone(data)
        safehouseRef.current = next
        snapshotRef.current = snap
        setSafehouse(next)
        setSnapshot(snap)
        setNotesEpoch(epoch => epoch + 1)
    }

    function commitSnapshot(patched: Safehouse) {
        const snap = structuredClone(patched)
        snapshotRef.current = snap
        setSnapshot(snap)
        cacheLive()
    }

    useEffect(() => {
        if (blank) {
            capture(blankSafehouse())
            return
        }
        const safehouseID = Number(pathname.split('/')[2])
        if (!Number.isFinite(safehouseID)) {
            if (!embedded) {
                navigate('/')
            }
            return
        }
        setLoadFailed(false)
        const apply = (data: Safehouse & { message?: string }) => {
            if (!data || data.message || !data.pages) {
                if (!embedded) {
                    navigate('/')
                } else {
                    setLoadFailed(true)
                }
                return
            }
            setLoadFailed(false)
            capture(data)
        }
        const onFail = () => {
            if (!embedded) {
                navigate('/')
            } else {
                setLoadFailed(true)
            }
        }
        const cached = cache[safehouseID]
        if (cached) {
            cached.safehouseInfo.then(data => apply(data as Safehouse & { message?: string })).catch(onFail)
            return
        }
        const request = axios.get(safehouseApiURL + '/' + safehouseID).then(({ data }) => {
            apply(data)
            return data as Safehouse
        })
        request.catch(onFail)
        dispatch(cacheSafehouse({ id: safehouseID, safehouseInfo: request }))
    }, [pathname, blank, embedded])

    function remember(next: Safehouse) {
        safehouseRef.current = next
        setSafehouse(next)
        if (!isEditing) {
            const snap = structuredClone(next)
            snapshotRef.current = snap
            setSnapshot(snap)
        }
    }

    function write(recipe: (current: Safehouse) => Safehouse): Safehouse | null {
        const current = safehouseRef.current
        if (!current) {
            return null
        }
        const next = recipe(current)
        remember(next)
        return next
    }

    function canPersist(pageID: number): boolean {
        const current = safehouseRef.current
        return !blank && !isEditing && !!current?.ownsThisSafehouse && pageID > 0 && !!current
    }

    function cacheLive() {
        const current = safehouseRef.current
        if (!current || !(current.id > 0)) {
            return
        }
        dispatch(cacheSafehouse({
            id: current.id,
            safehouseInfo: Promise.resolve(structuredClone(current))
        }))
    }

    async function postField(pageID: number, attribute: SafehouseFieldAttribute, value: unknown): Promise<{ success?: boolean, id?: number, message?: string } | null> {
        const current = safehouseRef.current
        if (!current || !canPersist(pageID)) {
            return null
        }
        setInFlight(count => count + 1)
        try {
            const { data } = await axios.post(safehouseApiURL + '/' + current.id + '/field', { pageID, attribute, value })
            if (!data?.success) {
                toast.error(typeof data?.message === 'string' ? data.message : 'Save failed')
                return data
            }
            cacheLive()
            return data
        } catch (error) {
            toast.error(failureMessage(error))
            return null
        } finally {
            setInFlight(count => count - 1)
        }
    }

    function syncFirstName(next: Safehouse, pageID: number) {
        const first = firstType1(next)
        if (first && first.pageID === pageID) {
            dispatch(updateSafehouseCatalogName({ id: next.id, name: catalogName(first.name) }))
        }
    }

    function syncIfFirstChanged(before: Safehouse, next: Safehouse) {
        const previous = firstType1(before)
        const after = firstType1(next)
        if (previous && after && previous.pageID !== after.pageID) {
            dispatch(updateSafehouseCatalogName({ id: next.id, name: catalogName(after.name) }))
        }
    }

    function setHeader(pageID: number, field: 'name' | 'location' | 'cRankLimit', value: string | SafehouseNumber) {
        const before = safehouseRef.current
        const next = write(current => mapPage(current, pageID, page => ({ ...page, [field]: value })))
        if (isEditing && field === 'name' && next && before) {
            syncFirstName(next, pageID)
        }
    }

    function commitFunction(pageID: number, section: SafehouseSection, index: number, nextRow: SafehouseFunctionRow) {
        const page = findPage(safehouseRef.current, pageID)
        const existing = page?.functions[section][index]
        if (!existing) {
            return
        }
        write(current => mapPage(current, pageID, candidate => {
            const rows = candidate.functions[section].slice()
            if (rowIsEmpty(nextRow)) {
                rows.splice(index, 1)
            } else {
                rows[index] = nextRow
            }
            return {
                ...candidate,
                functions: { ...candidate.functions, [section]: rows }
            }
        }))
        if (rowIsEmpty(nextRow) && existing.id > 0) {
            void postField(pageID, 'safehouseFunctionDelete', { id: existing.id })
        }
    }

    function blurFunctionCell(pageID: number, section: SafehouseSection, row: SafehouseFunctionRow, field: 'name' | 'rank' | 'space' | 'notes') {
        const livePage = findPage(safehouseRef.current, pageID)
        const live = livePage?.functions[section].find(candidate => candidate.id > 0 && candidate.id === row.id)
        if (!live) {
            return
        }
        const attribute: SafehouseFieldAttribute = field === 'name'
            ? 'safehouseFunctionName'
            : field === 'rank'
                ? 'safehouseFunctionRank'
                : field === 'space'
                    ? 'safehouseFunctionSpace'
                    : 'safehouseFunctionNotes'
        const value = field === 'name'
            ? { id: live.id, name: live.name }
            : field === 'rank'
                ? { id: live.id, rank: live.rank }
                : field === 'space'
                    ? { id: live.id, space: live.space }
                    : { id: live.id, notes: live.notes }
        void postField(pageID, attribute, value)
    }

    function toggleFunctionR(pageID: number, section: SafehouseSection, index: number, row: SafehouseFunctionRow) {
        const nextRow = { ...row, r: !row.r }
        commitFunction(pageID, section, index, nextRow)
        if (!rowIsEmpty(nextRow) && row.id > 0) {
            void postField(pageID, 'safehouseFunctionR', { id: row.id, r: nextRow.r })
        }
    }

    function insertFunction(pageID: number, section: SafehouseSection, row: SafehouseFunctionRow) {
        const page = findPage(safehouseRef.current, pageID)
        if (!page || page.functions[section].length >= SAFEHOUSE_SECTION_CAPS[section] || rowIsEmpty(row)) {
            return
        }
        const key = row.key ?? makeTempID()
        const nextRow = { ...row, id: 0, key }
        write(current => mapPage(current, pageID, candidate => ({
            ...candidate,
            functions: {
                ...candidate.functions,
                [section]: [...candidate.functions[section], nextRow]
            }
        })))
        if (!canPersist(pageID)) {
            return
        }
        void postField(pageID, 'safehouseFunctionInsert', {
            section,
            name: nextRow.name,
            rank: nextRow.rank,
            r: nextRow.r,
            space: nextRow.space,
            notes: nextRow.notes
        }).then(data => {
            const dropUnsaved = (source: Safehouse) => mapPage(source, pageID, candidate => ({
                ...candidate,
                functions: {
                    ...candidate.functions,
                    [section]: candidate.functions[section].filter(item => item.key !== key || item.id > 0)
                }
            }))
            const stamp = (source: Safehouse, id: number) => mapPage(source, pageID, candidate => ({
                ...candidate,
                functions: {
                    ...candidate.functions,
                    [section]: candidate.functions[section].map(item => item.key === key ? { ...item, id } : item)
                }
            }))
            if (!data?.success || typeof data.id !== 'number' || !(data.id > 0)) {
                if (safehouseRef.current) {
                    const next = dropUnsaved(safehouseRef.current)
                    safehouseRef.current = next
                    setSafehouse(next)
                }
                if (snapshotRef.current) {
                    const next = dropUnsaved(snapshotRef.current)
                    snapshotRef.current = next
                    setSnapshot(next)
                }
                return
            }
            const id = data.id
            const stillThere = findPage(safehouseRef.current, pageID)?.functions[section].some(candidate => candidate.key === key)
            if (!stillThere) {
                void postField(pageID, 'safehouseFunctionDelete', { id })
                return
            }
            if (safehouseRef.current) {
                const next = stamp(safehouseRef.current, id)
                safehouseRef.current = next
                setSafehouse(next)
            }
            if (snapshotRef.current) {
                const next = stamp(snapshotRef.current, id)
                snapshotRef.current = next
                setSnapshot(next)
            }
            cacheLive()
        })
    }

    function setFooter(pageID: number, field: 'wealth' | 'spaceLimit' | 'wear', value: SafehouseNumber) {
        write(current => mapPage(current, pageID, page => ({ ...page, [field]: value })))
    }

    function blurFooter(pageID: number, field: 'wealth' | 'spaceLimit' | 'wear', value: SafehouseNumber) {
        const attribute: SafehouseFieldAttribute = field === 'wealth'
            ? 'safehouseWealth'
            : field === 'spaceLimit'
                ? 'safehouseSpaceLimit'
                : 'safehouseWear'
        void postField(pageID, attribute, value)
    }

    function replacePages(before: Safehouse, pages: SafehousePage[], syncCatalog: boolean) {
        const next = { ...before, pages }
        remember(next)
        if (syncCatalog) {
            syncIfFirstChanged(before, next)
        }
    }

    function setDamage(pageID: number, field: 'npcs' | 'resources', value: string) {
        write(current => mapPage2(current, pageID, page => ({ ...page, [field]: value })))
    }

    function blurDamage(pageID: number, field: 'npcs' | 'resources', value: string) {
        const attribute: SafehouseFieldAttribute = field === 'npcs' ? 'safehouseNpcs' : 'safehouseResources'
        void postField(pageID, attribute, value)
    }

    function setHealingRow(pageID: number, index: number, column: number, value: string) {
        write(current => mapPage2(current, pageID, page => ({
            ...page,
            healing: filledHealing(page.healing).map(row => row.index === index && row.column === column ? { ...row, value } : row)
        })))
    }

    function blurHealingRow(pageID: number, index: number, column: number, value: string) {
        void postField(pageID, 'safehouseHealingRow', { index, column, value }).then(data => {
            if (!data?.success) {
                return
            }
            const id = value === '' ? 0 : (typeof data.id === 'number' && data.id > 0 ? data.id : 0)
            const stamp = (source: Safehouse) => mapPage2(source, pageID, page => ({
                ...page,
                healing: filledHealing(page.healing).map(row => row.index === index && row.column === column ? { id, index, column, value } : row)
            }))
            if (safehouseRef.current) {
                const next = stamp(safehouseRef.current)
                safehouseRef.current = next
                setSafehouse(next)
            }
            if (snapshotRef.current) {
                const next = stamp(snapshotRef.current)
                snapshotRef.current = next
                setSnapshot(next)
            }
            cacheLive()
        })
    }

    function setStress(pageID: number, field: 'itemTreasury', value: string) {
        write(current => mapPage3(current, pageID, page => ({ ...page, [field]: value })))
    }

    function blurStress(pageID: number, field: 'itemTreasury', value: string) {
        void postField(pageID, 'safehouseItemTreasury', value)
    }

    function setStressHealingRow(pageID: number, index: number, column: number, value: string) {
        write(current => mapPage3(current, pageID, page => ({
            ...page,
            healing: filledStressHealing(page.healing).map(row => row.index === index && row.column === column ? { ...row, value } : row)
        })))
    }

    function blurStressHealingRow(pageID: number, index: number, column: number, value: string) {
        void postField(pageID, 'safehouseStressHealingRow', { index, column, value }).then(data => {
            if (!data?.success) {
                return
            }
            const id = value === '' ? 0 : (typeof data.id === 'number' && data.id > 0 ? data.id : 0)
            const stamp = (source: Safehouse) => mapPage3(source, pageID, page => ({
                ...page,
                healing: filledStressHealing(page.healing).map(row => row.index === index && row.column === column ? { id, index, column, value } : row)
            }))
            if (safehouseRef.current) {
                const next = stamp(safehouseRef.current)
                safehouseRef.current = next
                setSafehouse(next)
            }
            if (snapshotRef.current) {
                const next = stamp(snapshotRef.current)
                snapshotRef.current = next
                setSnapshot(next)
            }
            cacheLive()
        })
    }

    function commitStressResource(pageID: number, index: number, nextRow: SafehouseStressResourceRow) {
        const page = findPage3(safehouseRef.current, pageID)
        const existing = page?.resources[index]
        if (!existing) {
            return
        }
        write(current => mapPage3(current, pageID, candidate => {
            const rows = candidate.resources.slice()
            if (stressResourceIsEmpty(nextRow)) {
                rows.splice(index, 1)
            } else {
                rows[index] = nextRow
            }
            return { ...candidate, resources: rows }
        }))
        if (stressResourceIsEmpty(nextRow) && existing.id > 0) {
            void postField(pageID, 'safehouseStressResourceDelete', { id: existing.id })
        }
    }

    function blurStressResource(pageID: number, row: SafehouseStressResourceRow) {
        const live = findPage3(safehouseRef.current, pageID)?.resources.find(candidate => candidate.id > 0 && candidate.id === row.id)
        if (!live) {
            return
        }
        void postField(pageID, 'safehouseStressResourceValue', { id: live.id, value: live.value })
    }

    function insertStressResource(pageID: number, row: SafehouseStressResourceRow) {
        const page = findPage3(safehouseRef.current, pageID)
        if (!page || page.resources.length >= SAFEHOUSE_STRESS_RESOURCES_CAP || stressResourceIsEmpty(row)) {
            return
        }
        const key = row.key ?? makeTempID()
        const nextRow = { ...row, id: 0, key }
        write(current => mapPage3(current, pageID, candidate => ({
            ...candidate,
            resources: [...candidate.resources, nextRow]
        })))
        if (!canPersist(pageID)) {
            return
        }
        void postField(pageID, 'safehouseStressResourceInsert', { value: nextRow.value }).then(data => {
            const dropUnsaved = (source: Safehouse) => mapPage3(source, pageID, candidate => ({
                ...candidate,
                resources: candidate.resources.filter(item => item.key !== key || item.id > 0)
            }))
            const stamp = (source: Safehouse, id: number) => mapPage3(source, pageID, candidate => ({
                ...candidate,
                resources: candidate.resources.map(item => item.key === key ? { ...item, id } : item)
            }))
            if (!data?.success || typeof data.id !== 'number' || !(data.id > 0)) {
                if (safehouseRef.current) {
                    const next = dropUnsaved(safehouseRef.current)
                    safehouseRef.current = next
                    setSafehouse(next)
                }
                if (snapshotRef.current) {
                    const next = dropUnsaved(snapshotRef.current)
                    snapshotRef.current = next
                    setSnapshot(next)
                }
                return
            }
            const id = data.id
            const stillThere = findPage3(safehouseRef.current, pageID)?.resources.some(candidate => candidate.key === key)
            if (!stillThere) {
                void postField(pageID, 'safehouseStressResourceDelete', { id })
                return
            }
            if (safehouseRef.current) {
                const next = stamp(safehouseRef.current, id)
                safehouseRef.current = next
                setSafehouse(next)
            }
            if (snapshotRef.current) {
                const next = stamp(snapshotRef.current, id)
                snapshotRef.current = next
                setSnapshot(next)
            }
            cacheLive()
        })
    }

    function commitIncome(pageID: number, index: number, nextRow: SafehouseIncomeRow) {
        const page = findPage2(safehouseRef.current, pageID)
        const existing = page?.income[index]
        if (!existing) {
            return
        }
        write(current => mapPage2(current, pageID, candidate => {
            const rows = candidate.income.slice()
            if (incomeIsEmpty(nextRow)) {
                rows.splice(index, 1)
            } else {
                rows[index] = nextRow
            }
            return { ...candidate, income: rows }
        }))
        if (incomeIsEmpty(nextRow) && existing.id > 0) {
            void postField(pageID, 'safehouseIncomeDelete', { id: existing.id })
        }
    }

    function blurIncomeCell(pageID: number, row: SafehouseIncomeRow, field: 'source' | 'amount' | 'lastAccounting') {
        const live = findPage2(safehouseRef.current, pageID)?.income.find(candidate => candidate.id > 0 && candidate.id === row.id)
        if (!live) {
            return
        }
        const attribute: SafehouseFieldAttribute = field === 'source'
            ? 'safehouseIncomeSource'
            : field === 'amount'
                ? 'safehouseIncomeAmount'
                : 'safehouseIncomeLastAccounting'
        const value = field === 'source'
            ? { id: live.id, source: live.source }
            : field === 'amount'
                ? { id: live.id, amount: live.amount }
                : { id: live.id, lastAccounting: live.lastAccounting }
        void postField(pageID, attribute, value)
    }

    function insertIncome(pageID: number, row: SafehouseIncomeRow) {
        const page = findPage2(safehouseRef.current, pageID)
        if (!page || page.income.length >= SAFEHOUSE_INCOME_CAP || incomeIsEmpty(row)) {
            return
        }
        const key = row.key ?? makeTempID()
        const nextRow = { ...row, id: 0, key }
        write(current => mapPage2(current, pageID, candidate => ({
            ...candidate,
            income: [...candidate.income, nextRow]
        })))
        if (!canPersist(pageID)) {
            return
        }
        void postField(pageID, 'safehouseIncomeInsert', {
            source: nextRow.source,
            amount: nextRow.amount,
            lastAccounting: nextRow.lastAccounting
        }).then(data => {
            const dropUnsaved = (source: Safehouse) => mapPage2(source, pageID, candidate => ({
                ...candidate,
                income: candidate.income.filter(item => item.key !== key || item.id > 0)
            }))
            const stamp = (source: Safehouse, id: number) => mapPage2(source, pageID, candidate => ({
                ...candidate,
                income: candidate.income.map(item => item.key === key ? { ...item, id } : item)
            }))
            if (!data?.success || typeof data.id !== 'number' || !(data.id > 0)) {
                if (safehouseRef.current) {
                    const next = dropUnsaved(safehouseRef.current)
                    safehouseRef.current = next
                    setSafehouse(next)
                }
                if (snapshotRef.current) {
                    const next = dropUnsaved(snapshotRef.current)
                    snapshotRef.current = next
                    setSnapshot(next)
                }
                return
            }
            const id = data.id
            const stillThere = findPage2(safehouseRef.current, pageID)?.income.some(candidate => candidate.key === key)
            if (!stillThere) {
                void postField(pageID, 'safehouseIncomeDelete', { id })
                return
            }
            if (safehouseRef.current) {
                const next = stamp(safehouseRef.current, id)
                safehouseRef.current = next
                setSafehouse(next)
            }
            if (snapshotRef.current) {
                const next = stamp(snapshotRef.current, id)
                snapshotRef.current = next
                setSnapshot(next)
            }
            cacheLive()
        })
    }

    function addPageAfter(index: number) {
        const current = safehouseRef.current
        if (!current) {
            return
        }
        if (current.pages.length >= SAFEHOUSE_SHEET_MAX) {
            toast.error(SAFEHOUSE_SHEET_CAP_MESSAGE)
            return
        }
        tempPageID.current -= 1
        const page = emptyPage1(tempPageID.current, makeTempID())
        const pages = current.pages.slice()
        pages.splice(index + 1, 0, page)
        replacePages(current, pages, true)
    }

    function addDamageHealingAfter(index: number) {
        const current = safehouseRef.current
        if (!current) {
            return
        }
        if (current.pages.length >= SAFEHOUSE_SHEET_MAX) {
            toast.error(SAFEHOUSE_SHEET_CAP_MESSAGE)
            return
        }
        tempPageID.current -= 1
        const page = emptyPage2(tempPageID.current, makeTempID())
        const pages = current.pages.slice()
        pages.splice(index + 1, 0, page)
        replacePages(current, pages, true)
    }

    function addStressHealingAfter(index: number) {
        const current = safehouseRef.current
        if (!current) {
            return
        }
        if (current.pages.length >= SAFEHOUSE_SHEET_MAX) {
            toast.error(SAFEHOUSE_SHEET_CAP_MESSAGE)
            return
        }
        tempPageID.current -= 1
        const page = emptyPage3(tempPageID.current, makeTempID())
        const pages = current.pages.slice()
        pages.splice(index + 1, 0, page)
        replacePages(current, pages, true)
    }

    function addNotesAfter(index: number) {
        const current = safehouseRef.current
        if (!current) {
            return
        }
        if (current.pages.length >= SAFEHOUSE_SHEET_MAX) {
            toast.error(SAFEHOUSE_SHEET_CAP_MESSAGE)
            return
        }
        tempPageID.current -= 1
        const page = emptyPage4(tempPageID.current, makeTempID())
        const pages = current.pages.slice()
        pages.splice(index + 1, 0, page)
        replacePages(current, pages, true)
    }

    function removePageAt(index: number) {
        const current = safehouseRef.current
        if (!current) {
            return
        }
        const page = current.pages[index]
        const firstIndex = current.pages.findIndex(candidate => candidate.type === 1)
        if (!page || (page.type === 1 && index === firstIndex)) {
            return
        }
        if (page.type === 4 || page.type === 3 || page.type === 2 || page.type === 1) {
            replacePages(current, current.pages.filter((_, pageIndex) => pageIndex !== index), false)
        }
    }

    interface NotesJob {
        pageID: number
        scene: string
        name: string
        index: number
        key?: string
        safehouseID: number
    }

    const notesFlight = useRef(new Map<string, { holding: boolean, counted: boolean, pending: NotesJob | null }>())

    function pumpNotes(queueId: string) {
        if (blank) {
            return
        }
        const slot = notesFlight.current.get(queueId)
        if (!slot || slot.holding || !slot.pending) {
            return
        }
        const job = slot.pending
        slot.pending = null
        slot.holding = true
        if (!slot.counted) {
            slot.counted = true
            setInFlight(count => count + 1)
        }
        const body: { pageID: number, attribute: 'safehouseNotesScene', value: string, index?: number, name?: string } = {
            pageID: job.pageID,
            attribute: 'safehouseNotesScene',
            value: job.scene
        }
        if (job.pageID <= 0) {
            body.index = job.index
            body.name = findNotesPage(safehouseRef.current, job.pageID, job.key)?.name ?? job.name
        }
        axios.post(safehouseApiURL + '/' + job.safehouseID + '/field', body)
            .then(({ data }) => {
                if (!data.success) {
                    toast.error(typeof data.message === 'string' ? data.message : NOTES_STROKE_NO_RESPONSE, { autoClose: false })
                    return
                }
                const minted = typeof data.pageID === 'number' && data.pageID > 0 ? data.pageID : undefined
                const live = safehouseRef.current
                if (minted && live) {
                    const nextLive = replaceNotesPageID(live, job.pageID, job.key, minted, job.scene, job.index, job.name)
                    safehouseRef.current = nextLive
                    setSafehouse(nextLive)
                    if (slot.pending && slot.pending.pageID <= 0) {
                        slot.pending = { ...slot.pending, pageID: minted }
                    }
                }
                const snap = snapshotRef.current
                if (!snap) {
                    return
                }
                const nextPageID = minted ?? job.pageID
                let patched = minted
                    ? replaceNotesPageID(snap, job.pageID, job.key, minted, job.scene, job.index, job.name)
                    : snap
                const liveScene = findNotesPage(safehouseRef.current, nextPageID, job.key)?.scene
                if (liveScene === job.scene) {
                    patched = updateNotesSceneState(patched, nextPageID, job.scene, job.key)
                }
                if (patched !== snap) {
                    commitSnapshot(patched)
                }
            })
            .catch(error => {
                const message = axios.isAxiosError(error) && typeof error.response?.data?.message === 'string'
                    ? error.response.data.message
                    : NOTES_STROKE_NO_RESPONSE
                toast.error(message, { autoClose: false })
            })
            .finally(() => {
                slot.holding = false
                if (slot.pending) {
                    pumpNotes(queueId)
                    return
                }
                slot.counted = false
                setInFlight(count => Math.max(0, count - 1))
            })
    }

    function updateNotesScene(pageID: number, scene: string) {
        write(current => updateNotesSceneState(current, pageID, scene))
    }

    function persistNotesScene(pageID: number, scene: string, key?: string) {
        if (blank) {
            return
        }
        const current = safehouseRef.current
        if (!current?.ownsThisSafehouse) {
            return
        }
        const index = current.pages.findIndex(page => page.type === 4 && (key ? page.key === key : page.pageID === pageID))
        if (index < 0) {
            return
        }
        const notesPage = current.pages[index]
        if (notesPage.type !== 4) {
            return
        }
        if (notesPage.scene !== scene) {
            const next = updateNotesSceneState(current, pageID, scene, key)
            safehouseRef.current = next
            setSafehouse(next)
        }
        const snapshotPage = findNotesPage(snapshotRef.current, notesPage.pageID, key)
        if (snapshotPage?.scene === scene) {
            return
        }
        const queueId = key ?? `id:${notesPage.pageID}`
        const slot = notesFlight.current.get(queueId) ?? { holding: false, counted: false, pending: null }
        notesFlight.current.set(queueId, slot)
        slot.pending = { pageID: notesPage.pageID, scene, name: notesPage.name ?? '', index, key, safehouseID: current.id }
        pumpNotes(queueId)
    }

    function updateNotesName(pageID: number, name: string, key?: string) {
        const current = safehouseRef.current
        if (!current) {
            return
        }
        const next = updateNotesNameState(current, pageID, name, key)
        safehouseRef.current = next
        setSafehouse(next)
    }

    function persistNotesName(pageID: number, name: string, key?: string) {
        if (blank || isEditing) {
            return
        }
        const current = safehouseRef.current
        if (!current?.ownsThisSafehouse) {
            return
        }
        const notesPage = findNotesPage(current, pageID, key)
        if (!notesPage) {
            return
        }
        const snapshotPage = findNotesPage(snapshotRef.current, notesPage.pageID, key)
        if ((snapshotPage?.name ?? '') === name) {
            return
        }
        if (notesPage.pageID <= 0 && name === '') {
            return
        }
        const index = current.pages.findIndex(page => page.type === 4 && (key ? page.key === key : page.pageID === notesPage.pageID))
        if (index < 0) {
            return
        }
        const body: { pageID: number, attribute: 'safehouseNotesName', value: string, index?: number, scene?: string } = {
            pageID: notesPage.pageID,
            attribute: 'safehouseNotesName',
            value: name
        }
        if (notesPage.pageID <= 0) {
            body.index = index
            body.scene = notesPage.scene
        }
        setInFlight(count => count + 1)
        axios.post(safehouseApiURL + '/' + current.id + '/field', body)
            .then(({ data }) => {
                if (!data.success) {
                    toast.error(typeof data.message === 'string' ? data.message : 'Save failed')
                    return
                }
                const minted = typeof data.pageID === 'number' && data.pageID > 0 ? data.pageID : undefined
                const live = safehouseRef.current
                if (minted && live) {
                    const nextLive = updateNotesNameState(replaceNotesPageID(live, notesPage.pageID, key, minted, notesPage.scene, index, name), minted, name, key)
                    safehouseRef.current = nextLive
                    setSafehouse(nextLive)
                }
                const snap = snapshotRef.current
                if (!snap) {
                    return
                }
                const nextPageID = minted ?? notesPage.pageID
                let patched = minted
                    ? replaceNotesPageID(snap, notesPage.pageID, key, minted, notesPage.scene, index, name)
                    : snap
                patched = updateNotesNameState(patched, nextPageID, name, key)
                commitSnapshot(patched)
                cacheLive()
            })
            .catch(error => {
                toast.error(failureMessage(error))
            })
            .finally(() => {
                setInFlight(count => Math.max(0, count - 1))
            })
    }

    function swapWithNext(index: number) {
        const current = safehouseRef.current
        if (!current || index >= current.pages.length - 1) {
            return
        }
        const pages = current.pages.slice()
        const swap = pages[index + 1]
        pages[index + 1] = pages[index]
        pages[index] = swap
        replacePages(current, pages, true)
    }

    function moveToTop(index: number) {
        const current = safehouseRef.current
        if (!current || index <= 0) {
            return
        }
        const pages = current.pages.slice()
        const [page] = pages.splice(index, 1)
        pages.unshift(page)
        replacePages(current, pages, true)
    }

    function moveToBottom(index: number) {
        const current = safehouseRef.current
        if (!current || index >= current.pages.length - 1) {
            return
        }
        const pages = current.pages.slice()
        const [page] = pages.splice(index, 1)
        pages.push(page)
        replacePages(current, pages, true)
    }

    async function save(): Promise<boolean> {
        const current = safehouseRef.current
        if (blank || !current) {
            return false
        }
        const first = firstType1(current)
        if (!first || first.name.trim() === '') {
            toast.error('Name cannot be empty')
            return false
        }
        const draft = current
        setSaving(true)
        try {
            const body = {
                ...draft,
                pages: draft.pages.map(page => (
                    page.type === 2
                        ? { ...page, healing: filledHealing(page.healing) }
                        : page.type === 3
                            ? { ...page, healing: filledStressHealing(page.healing) }
                            : page
                ))
            }
            const { data } = await axios.post(safehouseApiURL + '/' + draft.id, body)
            if (data?.message && !data.pages) {
                toast.error(data.message)
                return false
            }
            capture(data)
            dispatch(cacheSafehouse({ id: data.id, safehouseInfo: Promise.resolve(structuredClone(data)) }))
            dispatch(updateSafehouseCatalogInfo({ info: catalogFrom(data) }))
            return true
        } catch (error) {
            toast.error(failureMessage(error))
            return false
        } finally {
            setSaving(false)
        }
    }

    function revert() {
        const snap = snapshotRef.current
        if (!snap) {
            return
        }
        const next = structuredClone(snap)
        safehouseRef.current = next
        setSafehouse(next)
        setNotesEpoch(epoch => epoch + 1)
        const first = firstType1(next)
        if (first) {
            dispatch(updateSafehouseCatalogName({ id: next.id, name: catalogName(first.name) }))
        }
    }

    function restoreCatalogFromSnapshot() {
        const snap = snapshotRef.current
        if (!snap) {
            return
        }
        const first = firstType1(snap)
        if (!first) {
            return
        }
        dispatch(updateSafehouseCatalogName({ id: snap.id, name: catalogName(first.name) }))
    }

    const updates: SafehouseUpdates = {
        setHeader,
        commitFunction,
        insertFunction,
        blurFunctionCell,
        toggleFunctionR,
        setFooter,
        blurFooter,
        setDamage,
        blurDamage,
        setHealingRow,
        blurHealingRow,
        setStress,
        blurStress,
        setStressHealingRow,
        blurStressHealingRow,
        commitStressResource,
        insertStressResource,
        blurStressResource,
        commitIncome,
        insertIncome,
        blurIncomeCell,
        addPageAfter,
        addDamageHealingAfter,
        addStressHealingAfter,
        addNotesAfter,
        removePageAt,
        swapWithNext,
        moveToTop,
        moveToBottom,
        updateNotesScene,
        persistNotesScene,
        updateNotesName,
        persistNotesName
    }

    return {
        safehouse,
        loadFailed,
        isDirty: !!(safehouse && snapshot && JSON.stringify(safehouse) !== JSON.stringify(snapshot)),
        isViewSaving: saving || inFlight > 0,
        notesEpoch,
        save,
        revert,
        restoreCatalogFromSnapshot,
        updates
    }
}
