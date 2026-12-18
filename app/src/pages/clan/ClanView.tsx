import '../View.css'
import '../v2/V2View.css'
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { useBlocker } from 'react-router-dom'
import { toast } from 'react-toastify'
import { CLAN_SHEET_CAP_MESSAGE, CLAN_SHEET_MAX } from '@vault/common/interfaces/clan/clan'
import { SetLoadingFunction } from '../../components/loading/Loading'
import LoadingIndicator from '../../components/loading/components/LoadingIndicator'
import Sidebar from '../v2/components/sidebar/Sidebar'
import { clanSheetQuickNavRows } from '../v2/components/sidebar/sheetQuickNav'
import BlankContext from '../v2/contexts/BlankContext'
import EditingContext from '../v2/contexts/EditingContext'
import PageType4 from '../v2/pageTypes/pageType4/PageType4'
import PageTypeClan from './PageTypeClan'
import { downloadClan, clanPdfFileName } from './downloadClan'
import clanHook from './clanHook'

interface Props {
    setLoading?: SetLoadingFunction
    pathname: string
    blank?: boolean
}

export default function ClanView({ setLoading, pathname, blank = false }: Props) {
    const [isInitialLoad, setIsInitialLoad] = useState(true)
    const [isEditing, setIsEditing] = useState(false)
    const [viewQuickEdit, setViewQuickEdit] = useState(false)
    const [isDownloading, setIsDownloading] = useState(false)
    const [disclosedPageIDs, setDisclosedPageIDs] = useState<number[]>([])
    const [armedDeletePageIDs, setArmedDeletePageIDs] = useState<number[]>([])
    const downloadStarted = useRef(false)

    const { clan, isDirty, isViewSaving, notesEpoch, save, revert, restoreCatalogFromSnapshot, updates } = clanHook(pathname, isEditing, blank)
    const quickNavRows = useMemo(() => {
        if (!clan || blank || isEditing) {
            return []
        }
        return clanSheetQuickNavRows(clan.pages, pageID => `sheet-${pageID}`, 'sheet')
    }, [clan, blank, isEditing])
    const pageType4Updates = {
        updateNotesScene: updates.updateNotesScene,
        persistNotesScene: updates.persistNotesScene,
        updateNotesName: updates.updateNotesName,
        persistNotesName: updates.persistNotesName
    }
    const warnOnLeave = isDirty && isEditing

    useEffect(() => {
        if (clan && isInitialLoad) {
            document.title = `${blank ? 'Blank' : (clan.name || 'Blank')} - Bonfire Character Vault`
            window.scrollTo(0, 0)
            setIsInitialLoad(false)
        }
        if (setLoading) {
            setLoading(!!clan)
        }
    }, [clan, blank, isInitialLoad, setLoading])

    useEffect(() => {
        if (!warnOnLeave) {
            return
        }
        const onBeforeUnload = (event: BeforeUnloadEvent) => {
            event.preventDefault()
            event.returnValue = ''
        }
        window.addEventListener('beforeunload', onBeforeUnload)
        return () => window.removeEventListener('beforeunload', onBeforeUnload)
    }, [warnOnLeave])

    const blocker = useBlocker(warnOnLeave)

    useEffect(() => {
        if (blocker.state !== 'blocked') {
            return
        }
        if (window.confirm('Leave without saving? Changes you made may not be saved.')) {
            restoreCatalogFromSnapshot()
            blocker.proceed()
        } else {
            blocker.reset()
        }
    }, [blocker, restoreCatalogFromSnapshot])

    useEffect(() => {
        if (!isEditing) {
            setDisclosedPageIDs(ids => ids.length === 0 ? ids : [])
            setArmedDeletePageIDs(ids => ids.length === 0 ? ids : [])
        }
    }, [isEditing])

    const toggleViewQuickEdit = () => {
        if (blank) {
            return
        }
        setViewQuickEdit(!viewQuickEdit)
    }

    const saveClan = async () => {
        const saved = await save()
        if (saved) {
            setIsEditing(false)
        }
    }

    const revertClan = () => {
        revert()
        setIsEditing(false)
    }

    const disclosePage = (pageID: number) => {
        setDisclosedPageIDs(ids => ids.includes(pageID) ? ids : [...ids, pageID])
    }

    const restPage = (pageID: number) => {
        setDisclosedPageIDs(ids => ids.filter(id => id !== pageID))
    }

    const armDelete = (pageID: number) => {
        restPage(pageID)
        setArmedDeletePageIDs(ids => ids.includes(pageID) ? ids : [...ids, pageID])
    }

    const disarmDelete = (pageID: number) => {
        setArmedDeletePageIDs(ids => ids.filter(id => id !== pageID))
    }

    const onDownload = () => {
        setViewQuickEdit(false)
        setIsDownloading(true)
    }

    useEffect(() => {
        if (!isDownloading || !clan || downloadStarted.current) {
            return
        }
        downloadStarted.current = true
        downloadClan(clanPdfFileName(blank ? 'Blank' : clan.name))
            .catch(() => {
                toast.error('The clan could not be downloaded.')
            })
            .finally(() => {
                downloadStarted.current = false
                setIsDownloading(false)
            })
    }, [isDownloading, clan, blank])

    const scrollSheetIntoView = (pageID: number) => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.getElementById('sheet-' + pageID)?.scrollIntoView({ block: 'nearest' })
            })
        })
    }

    const firstType1Index = clan?.pages.findIndex(page => page.type === 1) ?? -1

    return (
        <div className="home-shell v2">
            {isDownloading && (
                <div className="download-banner">
                    <h1>Downloading</h1>
                    <LoadingIndicator stylings="" secondary={true} />
                </div>
            )}
            <BlankContext value={blank}>
                <EditingContext value={isEditing}>
                    <div className="clan-shell">
                        <div className={`page-shell${blank ? ' blank' : ''} ${isEditing ? 'view-edit' : viewQuickEdit ? 'view-quick-edit' : ''}`}>
                            {clan && clan.pages.map((page, index) => (
                                <Fragment key={page.type === 1 || page.type === 2 ? (page.key ?? page.pageID) : page.pageID}>
                                    <div id={'sheet-' + page.pageID}>
                                        {page.type === 1 ? (
                                            <PageTypeClan page={page} updates={updates} />
                                        ) : page.type === 2 ? (
                                            <PageType4
                                                key={`${page.key ?? page.pageID}:${notesEpoch}`}
                                                pageInfo={{ type: 4, pageID: page.pageID, key: page.key, scene: page.scene, name: page.name }}
                                                updates={pageType4Updates}
                                                notesEpoch={notesEpoch}
                                                ownsThisCharacter={clan.ownsThisClan}
                                            />
                                        ) : (
                                            <div className="page card page-type-clan"></div>
                                        )}
                                    </div>
                                    {isEditing && (
                                        <div className="page-gutter">
                                            {armedDeletePageIDs.includes(page.pageID) && (page.type === 2 || (page.type === 1 && index !== firstType1Index)) ? (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="bottom-buttons delete-page confirm"
                                                        data-tooltip-id="my-tooltip"
                                                        data-tooltip-content="This deletes the page above this button. This delete isn't permanent until you save the sheet"
                                                        onClick={() => updates.removePageAt(index)}
                                                    ><i className="fa-solid fa-trash-check"></i></button>
                                                    <button
                                                        type="button"
                                                        className="bottom-buttons delete-page-cancel"
                                                        data-tooltip-id="my-tooltip"
                                                        data-tooltip-content="Never mind"
                                                        onClick={() => disarmDelete(page.pageID)}
                                                    ><i className="fa-solid fa-rotate-left"></i></button>
                                                </>
                                            ) : disclosedPageIDs.includes(page.pageID) ? (
                                                <>
                                                    {clan.pages.length < CLAN_SHEET_MAX && (
                                                        <h4
                                                            className="page-count"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content={CLAN_SHEET_CAP_MESSAGE}
                                                        >{clan.pages.length} / {CLAN_SHEET_MAX}</h4>
                                                    )}
                                                    <button
                                                        type="button"
                                                        className="bottom-buttons add-page"
                                                        onClick={() => {
                                                            if (clan.pages.length >= CLAN_SHEET_MAX) {
                                                                toast.error(CLAN_SHEET_CAP_MESSAGE)
                                                                restPage(page.pageID)
                                                                return
                                                            }
                                                            updates.addPageAfter(index)
                                                            restPage(page.pageID)
                                                        }}
                                                    ><i className="fa-solid fa-plus"></i> Clan</button>
                                                    <button
                                                        type="button"
                                                        className="bottom-buttons add-page"
                                                        onClick={() => {
                                                            if (clan.pages.length >= CLAN_SHEET_MAX) {
                                                                toast.error(CLAN_SHEET_CAP_MESSAGE)
                                                                restPage(page.pageID)
                                                                return
                                                            }
                                                            updates.addNotesAfter(index)
                                                            restPage(page.pageID)
                                                        }}
                                                    ><i className="fa-solid fa-plus"></i> Notes</button>
                                                    <button
                                                        type="button"
                                                        className="primary"
                                                        data-tooltip-id="my-tooltip"
                                                        data-tooltip-content="Never mind"
                                                        onClick={() => restPage(page.pageID)}
                                                    ><i className="fa-solid fa-rotate-left"></i></button>
                                                </>
                                            ) : (
                                                <>
                                                    {index < clan.pages.length - 1 && (
                                                        <button
                                                            type="button"
                                                            className="bottom-buttons"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content="Swap with the sheet below"
                                                            onClick={() => {
                                                                updates.swapWithNext(index)
                                                                scrollSheetIntoView(page.pageID)
                                                            }}
                                                        ><i className="fa-solid fa-arrow-up-arrow-down"></i></button>
                                                    )}
                                                    {index > 0 && (
                                                        <button
                                                            type="button"
                                                            className="bottom-buttons"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content="Move this sheet to the top"
                                                            onClick={() => {
                                                                updates.moveToTop(index)
                                                                scrollSheetIntoView(page.pageID)
                                                            }}
                                                        ><i className="fa-solid fa-up-to-line"></i></button>
                                                    )}
                                                    {index < clan.pages.length - 1 && (
                                                        <button
                                                            type="button"
                                                            className="bottom-buttons"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content="Move this sheet to the bottom"
                                                            onClick={() => {
                                                                updates.moveToBottom(index)
                                                                scrollSheetIntoView(page.pageID)
                                                            }}
                                                        ><i className="fa-solid fa-down-to-line"></i></button>
                                                    )}
                                                    {clan.pages.length >= CLAN_SHEET_MAX ? (
                                                        <span
                                                            className="add-page"
                                                            tabIndex={0}
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content={CLAN_SHEET_CAP_MESSAGE}
                                                        >
                                                            <button type="button" className="bottom-buttons" disabled style={{ pointerEvents: 'none' }}>
                                                                <i className="fa-solid fa-file-circle-plus"></i>
                                                            </button>
                                                        </span>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            className="bottom-buttons add-page"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content="Click to Add New Pages"
                                                            onClick={() => disclosePage(page.pageID)}
                                                        ><i className="fa-solid fa-file-circle-plus"></i></button>
                                                    )}
                                                    {page.type === 1 && index === firstType1Index ? (
                                                        <button
                                                            type="button"
                                                            className="bottom-buttons delete-page disabled"
                                                            aria-disabled="true"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content="You can never remove this page."
                                                            onClick={() => { return }}
                                                        ><i className="fa-solid fa-trash"></i></button>
                                                    ) : page.type === 1 || page.type === 2 ? (
                                                        <button
                                                            type="button"
                                                            className="bottom-buttons delete-page"
                                                            data-tooltip-id="my-tooltip"
                                                            data-tooltip-content="This deletes the page above this button"
                                                            onClick={() => armDelete(page.pageID)}
                                                        ><i className="fa-solid fa-trash"></i></button>
                                                    ) : null}
                                                </>
                                            )}
                                        </div>
                                    )}
                                </Fragment>
                            ))}
                        </div>
                        {clan && (
                            <Sidebar
                                toggleIsEditing={() => {
                                    if (blank) {
                                        return
                                    }
                                    setIsEditing(!isEditing)
                                }}
                                toggleViewQuickEdit={toggleViewQuickEdit}
                                viewQuickEdit={viewQuickEdit}
                                saveCharacter={saveClan}
                                revertCharacterToUnedited={revertClan}
                                ownsThisCharacter={clan.ownsThisClan}
                                isViewSaving={isViewSaving}
                                onDownload={onDownload}
                                isDownloading={isDownloading}
                                quickNavRows={quickNavRows}
                            />
                        )}
                    </div>
                </EditingContext>
            </BlankContext>
        </div>
    )
}
