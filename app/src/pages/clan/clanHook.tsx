import axios from 'axios'
import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
    CLAN_DEFAULT_NAME,
    CLAN_GIFT_CAP,
    CLAN_KIN_CAP,
    CLAN_KITH_CAP,
    CLAN_LIST_TEXT_MAX,
    Clan,
    ClanFieldAttribute,
    ClanGiftRow,
    ClanNameRow,
    ClanPage,
    ClanPage1,
    ClanPage2,
    emptyPage1,
    emptyPage2
} from '@vault/common/interfaces/clan/clan'
import { NOTES_STROKE_NO_RESPONSE } from '@vault/common/interfaces/v2/page4/notesScene'
import { textareaCaps, textareaCharCount } from '@vault/common/textareaLimits'
import { clanApiURL } from '../../frontend-config'
import { cacheClan, ClanCacheMap } from '../../redux/slices/characterCacheSlice'
import makeTempID from '../../utilities/makeTempId'

export interface ClanUpdates {
    setName: (pageID: number, value: string) => void
    setCapability: (pageID: number, value: string) => void
    blurCapability: (pageID: number, value: string) => void
    setSigil: (pageID: number, value: string) => void
    commitGift: (pageID: number, index: number, next: ClanGiftRow) => void
    insertGift: (pageID: number, row: ClanGiftRow) => void
    blurGiftCell: (pageID: number, row: ClanGiftRow, field: 'gift' | 'because') => void
    commitKith: (pageID: number, index: number, next: ClanNameRow) => void
    insertKith: (pageID: number, row: ClanNameRow) => void
    blurKith: (pageID: number, row: ClanNameRow) => void
    commitKin: (pageID: number, index: number, next: ClanNameRow) => void
    insertKin: (pageID: number, row: ClanNameRow) => void
    blurKin: (pageID: number, row: ClanNameRow) => void
    setTreasury: (pageID: number, value: string) => void
    blurTreasury: (pageID: number, value: string) => void
    addPageAfter: (index: number) => void
    addNotesAfter: (index: number) => void
    removePageAt: (index: number) => void
    swapWithNext: (index: number) => void
    moveToTop: (index: number) => void
    moveToBottom: (index: number) => void
    updateNotesScene: (pageID: number, scene: string) => void
    persistNotesScene: (pageID: number, scene: string, key?: string) => void
    updateNotesName: (pageID: number, name: string, key?: string) => void
    persistNotesName: (pageID: number, name: string, key?: string) => void
}

function firstType1(clan: Clan): ClanPage1 | undefined {
    return clan.pages.find((page): page is ClanPage1 => page.type === 1)
}

function giftEmpty(row: ClanGiftRow) {
    return row.gift === '' && row.because === ''
}

function nameEmpty(row: ClanNameRow) {
    return row.name === ''
}

function mapPage1(clan: Clan, pageID: number, recipe: (page: ClanPage1) => ClanPage1): Clan {
    return {
        ...clan,
        pages: clan.pages.map(page => page.type === 1 && page.pageID === pageID ? recipe(page) : page)
    }
}

function blankClan(): Clan {
    return {
        id: 0,
        name: '',
        ownsThisClan: false,
        pages: [emptyPage1(0)]
    }
}

function failureMessage(error: unknown) {
    if (axios.isAxiosError(error) && typeof error.response?.data?.message === 'string') {
        return error.response.data.message
    }
    return 'Save failed'
}

export default function clanHook(pathname: string, isEditing: boolean, blank: boolean, options?: { embedded?: boolean }) {
    const embedded = !!options?.embedded
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const cache: ClanCacheMap = useSelector((state: { charactersCache: { characterCache: { clan: ClanCacheMap } } }) => state.charactersCache.characterCache.clan)
    const [clan, setClan] = useState<Clan | null>(null)
    const [loadFailed, setLoadFailed] = useState(false)
    const [snapshot, setSnapshot] = useState<Clan | null>(null)
    const [inFlight, setInFlight] = useState(0)
    const [notesEpoch, setNotesEpoch] = useState(0)
    const clanRef = useRef<Clan | null>(null)
    const snapshotRef = useRef<Clan | null>(null)

    const isDirty = !!clan && !!snapshot && JSON.stringify(clan) !== JSON.stringify(snapshot)
    const isViewSaving = inFlight > 0

    useEffect(() => {
        function capture(data: Clan) {
            const copy = structuredClone(data)
            clanRef.current = copy
            snapshotRef.current = structuredClone(data)
            setClan(copy)
            setSnapshot(structuredClone(data))
            setNotesEpoch(value => value + 1)
        }
        if (blank) {
            capture(blankClan())
            return
        }
        const clanID = Number(pathname.split('/')[2])
        if (!Number.isFinite(clanID)) {
            if (!embedded) {
                navigate('/')
            }
            return
        }
        setLoadFailed(false)
        const apply = (data: Clan & { message?: string }) => {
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
        const cached = cache[clanID]
        if (cached) {
            cached.clanInfo.then(data => apply(data as Clan & { message?: string })).catch(onFail)
            return
        }
        const request = axios.get(clanApiURL + '/' + clanID).then(({ data }) => {
            apply(data)
            return data as Clan
        })
        request.catch(onFail)
        dispatch(cacheClan({ id: clanID, clanInfo: request }))
    }, [pathname, blank, embedded, navigate])

    function remember(next: Clan) {
        clanRef.current = next
        setClan(next)
        if (!isEditing) {
            const snap = structuredClone(next)
            snapshotRef.current = snap
            setSnapshot(snap)
        }
    }

    function write(recipe: (current: Clan) => Clan): Clan | null {
        const current = clanRef.current
        if (!current) {
            return null
        }
        const next = recipe(current)
        remember(next)
        return next
    }

    function canPersist(pageID: number): boolean {
        const current = clanRef.current
        return !blank && !isEditing && !!current?.ownsThisClan && pageID > 0 && !!current
    }

    function cacheLive() {
        const current = clanRef.current
        if (!current || !(current.id > 0)) {
            return
        }
        dispatch(cacheClan({
            id: current.id,
            clanInfo: Promise.resolve(structuredClone(current))
        }))
    }

    async function postField(pageID: number, attribute: ClanFieldAttribute, value: unknown): Promise<{ success?: boolean, id?: number, message?: string } | null> {
        const current = clanRef.current
        if (!current || !canPersist(pageID)) {
            return null
        }
        setInFlight(count => count + 1)
        try {
            const { data } = await axios.post(clanApiURL + '/' + current.id + '/field', { pageID, attribute, value })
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

    function setName(pageID: number, value: string) {
        write(current => mapPage1(current, pageID, page => ({ ...page, name: value })))
    }

    function setCapability(pageID: number, value: string) {
        if (isEditing) {
            write(current => mapPage1(current, pageID, page => ({ ...page, capability: value })))
            return
        }
        const current = clanRef.current
        if (!current) {
            return
        }
        const next = mapPage1(current, pageID, page => ({ ...page, capability: value }))
        clanRef.current = next
        setClan(next)
    }

    function setSigil(pageID: number, value: string) {
        write(current => mapPage1(current, pageID, page => ({ ...page, sigil: value })))
    }

    function blurCapability(pageID: number, value: string) {
        if (!canPersist(pageID)) {
            return
        }
        const snapPage = snapshotRef.current?.pages.find((page): page is ClanPage1 => page.type === 1 && page.pageID === pageID)
        if (snapPage && snapPage.capability === value) {
            return
        }
        void postField(pageID, 'clanCapability', value).then(data => {
            if (!data?.success) {
                return
            }
            const snap = snapshotRef.current
            if (!snap) {
                return
            }
            const patched = mapPage1(snap, pageID, page => ({ ...page, capability: value }))
            snapshotRef.current = patched
            setSnapshot(patched)
        })
    }

    function commitGift(pageID: number, index: number, next: ClanGiftRow) {
        write(current => mapPage1(current, pageID, page => {
            const gifts = [...page.gifts]
            if (giftEmpty(next) && next.id > 0) {
                void postField(pageID, 'clanGiftDelete', { id: next.id })
                gifts.splice(index, 1)
            } else {
                gifts[index] = next
            }
            return { ...page, gifts }
        }))
    }

    function insertGift(pageID: number, row: ClanGiftRow) {
        write(current => mapPage1(current, pageID, page => {
            if (page.gifts.length >= CLAN_GIFT_CAP) {
                return page
            }
            return { ...page, gifts: [...page.gifts, row] }
        }))
        if (canPersist(pageID)) {
            void postField(pageID, 'clanGiftInsert', { gift: row.gift, because: row.because }).then(data => {
                if (data?.id) {
                    write(current => mapPage1(current, pageID, page => ({
                        ...page,
                        gifts: page.gifts.map(gift => gift.key === row.key ? { ...gift, id: data.id as number } : gift)
                    })))
                }
            })
        }
    }

    function blurGiftCell(pageID: number, row: ClanGiftRow, field: 'gift' | 'because') {
        if (row.id <= 0) {
            return
        }
        if (giftEmpty(row)) {
            void postField(pageID, 'clanGiftDelete', { id: row.id })
            write(current => mapPage1(current, pageID, page => ({
                ...page,
                gifts: page.gifts.filter(gift => gift.id !== row.id)
            })))
            return
        }
        void postField(pageID, field === 'gift' ? 'clanGift' : 'clanBecause', { id: row.id, [field]: row[field] })
    }

    function commitNameList(
        pageID: number,
        which: 'kith' | 'kin',
        index: number,
        next: ClanNameRow,
        deleteAttr: ClanFieldAttribute
    ) {
        write(current => mapPage1(current, pageID, page => {
            const list = [...page[which]]
            if (nameEmpty(next) && next.id > 0) {
                void postField(pageID, deleteAttr, { id: next.id })
                list.splice(index, 1)
            } else {
                list[index] = next
            }
            return { ...page, [which]: list }
        }))
    }

    function insertNameList(
        pageID: number,
        which: 'kith' | 'kin',
        row: ClanNameRow,
        cap: number,
        insertAttr: ClanFieldAttribute
    ) {
        write(current => mapPage1(current, pageID, page => {
            if (page[which].length >= cap) {
                return page
            }
            return { ...page, [which]: [...page[which], row] }
        }))
        if (canPersist(pageID)) {
            void postField(pageID, insertAttr, { name: row.name }).then(data => {
                if (data?.id) {
                    write(current => mapPage1(current, pageID, page => ({
                        ...page,
                        [which]: page[which].map(item => item.key === row.key ? { ...item, id: data.id as number } : item)
                    })))
                }
            })
        }
    }

    function blurNameList(pageID: number, which: 'kith' | 'kin', row: ClanNameRow, valueAttr: ClanFieldAttribute, deleteAttr: ClanFieldAttribute) {
        if (row.id <= 0) {
            return
        }
        if (nameEmpty(row)) {
            void postField(pageID, deleteAttr, { id: row.id })
            write(current => mapPage1(current, pageID, page => ({
                ...page,
                [which]: page[which].filter(item => item.id !== row.id)
            })))
            return
        }
        void postField(pageID, valueAttr, { id: row.id, name: row.name.slice(0, CLAN_LIST_TEXT_MAX) })
    }

    function setTreasury(pageID: number, value: string) {
        write(current => mapPage1(current, pageID, page => ({ ...page, treasury: value })))
    }

    function blurTreasury(pageID: number, value: string) {
        if (textareaCharCount(value) > textareaCaps.clanTreasury) {
            toast.error('Text is too long')
            return
        }
        void postField(pageID, 'clanTreasury', value)
    }

    function nextTempPageID(pages: ClanPage[]) {
        const ids = pages.map(page => page.pageID)
        let temp = 0
        while (ids.includes(temp)) {
            temp -= 1
        }
        return temp
    }

    function addPageAfter(index: number) {
        write(current => {
            const pageID = nextTempPageID(current.pages)
            const pages = [...current.pages]
            pages.splice(index + 1, 0, emptyPage1(pageID, makeTempID()))
            return { ...current, pages }
        })
    }

    function addNotesAfter(index: number) {
        write(current => {
            const pageID = nextTempPageID(current.pages)
            const pages = [...current.pages]
            pages.splice(index + 1, 0, emptyPage2(pageID, makeTempID()))
            return { ...current, pages }
        })
    }

    function removePageAt(index: number) {
        write(current => {
            const pages = [...current.pages]
            pages.splice(index, 1)
            return { ...current, pages }
        })
    }

    function swapWithNext(index: number) {
        write(current => {
            if (index < 0 || index >= current.pages.length - 1) {
                return current
            }
            const pages = [...current.pages]
            const temp = pages[index]
            pages[index] = pages[index + 1]
            pages[index + 1] = temp
            return { ...current, pages }
        })
    }

    function moveToTop(index: number) {
        write(current => {
            if (index <= 0) {
                return current
            }
            const pages = [...current.pages]
            const [page] = pages.splice(index, 1)
            pages.unshift(page)
            return { ...current, pages }
        })
    }

    function moveToBottom(index: number) {
        write(current => {
            if (index < 0 || index >= current.pages.length - 1) {
                return current
            }
            const pages = [...current.pages]
            const [page] = pages.splice(index, 1)
            pages.push(page)
            return { ...current, pages }
        })
    }

    function updateNotesScene(pageID: number, scene: string) {
        write(current => ({
            ...current,
            pages: current.pages.map(page => page.type === 2 && page.pageID === pageID ? { ...page, scene } : page)
        }))
    }

    function sameNotesPage(page: ClanPage2, pageID: number, key?: string) {
        return key ? page.key === key : page.pageID === pageID
    }

    function findNotesPage(source: Clan | null, pageID: number, key?: string): ClanPage2 | undefined {
        return source?.pages.find((page): page is ClanPage2 => page.type === 2 && sameNotesPage(page, pageID, key))
    }

    function updateNotesName(pageID: number, name: string, key?: string) {
        const current = clanRef.current
        if (!current) {
            return
        }
        const next = {
            ...current,
            pages: current.pages.map(page => page.type === 2 && sameNotesPage(page, pageID, key) ? { ...page, name } : page)
        }
        clanRef.current = next
        setClan(next)
    }

    function persistNotesScene(pageID: number, scene: string, key?: string) {
        const current = clanRef.current
        if (!current || blank || !current.ownsThisClan) {
            return
        }
        const index = current.pages.findIndex(page => page.type === 2 && (key ? page.key === key : page.pageID === pageID))
        const notesPage = index >= 0 && current.pages[index]?.type === 2 ? current.pages[index] as ClanPage2 : undefined
        const body: { pageID: number, attribute: 'clanNotesScene', value: string, key?: string, index?: number, name?: string } = {
            pageID,
            attribute: 'clanNotesScene',
            value: scene,
            key
        }
        if (pageID <= 0) {
            body.index = index
            body.name = notesPage?.name ?? ''
        }
        setInFlight(count => count + 1)
        axios.post(clanApiURL + '/' + current.id + '/field', body)
            .then(({ data }) => {
                if (!data?.success) {
                    toast.error(typeof data?.message === 'string' ? data.message : NOTES_STROKE_NO_RESPONSE)
                    return
                }
                if (typeof data.pageID === 'number' && data.pageID > 0 && pageID <= 0) {
                    const minted = data.pageID as number
                    const live = clanRef.current
                    if (live) {
                        const next = {
                            ...live,
                            pages: live.pages.map(page => page.type === 2 && (key ? page.key === key : page.pageID === pageID)
                                ? { ...page, pageID: minted }
                                : page)
                        }
                        clanRef.current = next
                        setClan(next)
                    }
                    const snap = snapshotRef.current
                    if (snap) {
                        const patched = {
                            ...snap,
                            pages: snap.pages.map(page => page.type === 2 && (key ? page.key === key : page.pageID === pageID)
                                ? { ...page, pageID: minted }
                                : page)
                        }
                        snapshotRef.current = patched
                        setSnapshot(patched)
                    }
                }
                cacheLive()
            })
            .catch(() => toast.error(NOTES_STROKE_NO_RESPONSE))
            .finally(() => setInFlight(count => count - 1))
    }

    function persistNotesName(pageID: number, name: string, key?: string) {
        if (blank || isEditing) {
            return
        }
        const current = clanRef.current
        if (!current?.ownsThisClan) {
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
        const index = current.pages.findIndex(page => page.type === 2 && sameNotesPage(page, notesPage.pageID, key))
        if (index < 0) {
            return
        }
        const body: { pageID: number, attribute: 'clanNotesName', value: string, index?: number, scene?: string } = {
            pageID: notesPage.pageID,
            attribute: 'clanNotesName',
            value: name
        }
        if (notesPage.pageID <= 0) {
            body.index = index
            body.scene = notesPage.scene
        }
        setInFlight(count => count + 1)
        axios.post(clanApiURL + '/' + current.id + '/field', body)
            .then(({ data }) => {
                if (!data?.success) {
                    toast.error(typeof data?.message === 'string' ? data.message : 'Save failed')
                    return
                }
                const minted = typeof data.pageID === 'number' && data.pageID > 0 ? data.pageID : undefined
                const live = clanRef.current
                if (minted && live) {
                    const next = {
                        ...live,
                        pages: live.pages.map(page => page.type === 2 && sameNotesPage(page, notesPage.pageID, key)
                            ? { ...page, pageID: minted, name }
                            : page)
                    }
                    clanRef.current = next
                    setClan(next)
                }
                const snap = snapshotRef.current
                if (snap) {
                    const nextPageID = minted ?? notesPage.pageID
                    const patched = {
                        ...snap,
                        pages: snap.pages.map(page => page.type === 2 && sameNotesPage(page, notesPage.pageID, key)
                            ? { ...page, pageID: nextPageID, name }
                            : page)
                    }
                    snapshotRef.current = patched
                    setSnapshot(patched)
                }
                cacheLive()
            })
            .catch(error => toast.error(failureMessage(error)))
            .finally(() => setInFlight(count => count - 1))
    }

    async function save(): Promise<boolean> {
        const current = clanRef.current
        if (!current || blank || !current.ownsThisClan) {
            return false
        }
        const first = firstType1(current)
        if (first && !first.name.trim()) {
            return false
        }
        setInFlight(count => count + 1)
        try {
            const { data } = await axios.post(clanApiURL + '/' + current.id, current)
            if (!data?.pages) {
                toast.error(typeof data?.message === 'string' ? data.message : 'Save failed')
                if (snapshotRef.current) {
                    remember(structuredClone(snapshotRef.current))
                }
                return false
            }
            const next = data as Clan
            next.name = firstType1(next)?.name.trim() ? firstType1(next)!.name : CLAN_DEFAULT_NAME
            clanRef.current = next
            snapshotRef.current = structuredClone(next)
            setClan(next)
            setSnapshot(structuredClone(next))
            setNotesEpoch(value => value + 1)
            cacheLive()
            return true
        } catch (error) {
            toast.error(failureMessage(error))
            if (snapshotRef.current) {
                remember(structuredClone(snapshotRef.current))
            }
            return false
        } finally {
            setInFlight(count => count - 1)
        }
    }

    function revert() {
        if (snapshotRef.current) {
            remember(structuredClone(snapshotRef.current))
            setNotesEpoch(value => value + 1)
        }
    }

    function restoreCatalogFromSnapshot() {
        if (snapshotRef.current) {
            remember(structuredClone(snapshotRef.current))
        }
    }

    const updates: ClanUpdates = {
        setName,
        setCapability,
        blurCapability,
        setSigil,
        commitGift,
        insertGift,
        blurGiftCell,
        commitKith: (pageID, index, next) => commitNameList(pageID, 'kith', index, next, 'clanKithDelete'),
        insertKith: (pageID, row) => insertNameList(pageID, 'kith', row, CLAN_KITH_CAP, 'clanKithInsert'),
        blurKith: (pageID, row) => blurNameList(pageID, 'kith', row, 'clanKithName', 'clanKithDelete'),
        commitKin: (pageID, index, next) => commitNameList(pageID, 'kin', index, next, 'clanKinDelete'),
        insertKin: (pageID, row) => insertNameList(pageID, 'kin', row, CLAN_KIN_CAP, 'clanKinInsert'),
        blurKin: (pageID, row) => blurNameList(pageID, 'kin', row, 'clanKinName', 'clanKinDelete'),
        setTreasury,
        blurTreasury,
        addPageAfter,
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
        clan,
        loadFailed,
        isDirty,
        isViewSaving,
        notesEpoch,
        save,
        revert,
        restoreCatalogFromSnapshot,
        updates
    }
}
