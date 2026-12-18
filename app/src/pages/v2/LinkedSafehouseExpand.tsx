import { Fragment, useEffect, useRef } from 'react'
import PageType4 from './pageTypes/pageType4/PageType4'
import PageTypeSafehouse from '../safehouse/PageTypeSafehouse'
import PageTypeSafehouseDamage from '../safehouse/PageTypeSafehouseDamage'
import PageTypeSafehouseStress from '../safehouse/PageTypeSafehouseStress'
import safehouseHook from '../safehouse/safehouseHook'
import { SafehousePage } from '@vault/common/interfaces/safehouse/safehouse'

interface Props {
    safehouseID: number
    onPages?: (pages: SafehousePage[] | 'failed' | null) => void
}

export default function LinkedSafehouseExpand({ safehouseID, onPages }: Props) {
    const { safehouse, loadFailed, notesEpoch, updates } = safehouseHook(`/s/${safehouseID}`, false, false, { embedded: true })
    const onPagesRef = useRef(onPages)
    onPagesRef.current = onPages

    useEffect(() => {
        onPagesRef.current?.(safehouse ? safehouse.pages : loadFailed ? 'failed' : null)
        return () => onPagesRef.current?.(null)
    }, [safehouse, loadFailed])
    const pageType4Updates = {
        updateNotesScene: updates.updateNotesScene,
        persistNotesScene: updates.persistNotesScene,
        updateNotesName: updates.updateNotesName,
        persistNotesName: updates.persistNotesName
    }

    if (!safehouse) {
        return null
    }

    return (
        <>
            {safehouse.pages.map(page => (
                <Fragment key={page.type === 1 || page.type === 4 ? (page.key ?? page.pageID) : page.pageID}>
                    <div id={'linked-safehouse-' + safehouseID + '-sheet-' + page.pageID}>
                        {page.type === 1 ? (
                            <PageTypeSafehouse page={page} updates={updates} />
                        ) : page.type === 2 ? (
                            <PageTypeSafehouseDamage page={page} updates={updates} />
                        ) : page.type === 3 ? (
                            <PageTypeSafehouseStress page={page} updates={updates} />
                        ) : page.type === 4 ? (
                            <PageType4
                                key={`${page.key ?? page.pageID}:${notesEpoch}`}
                                pageInfo={page}
                                updates={pageType4Updates}
                                notesEpoch={notesEpoch}
                                ownsThisCharacter={safehouse.ownsThisSafehouse}
                            />
                        ) : null}
                    </div>
                </Fragment>
            ))}
        </>
    )
}
