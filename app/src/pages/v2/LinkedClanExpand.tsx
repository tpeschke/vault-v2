import { Fragment } from 'react'
import PageType4 from './pageTypes/pageType4/PageType4'
import PageTypeClan from '../clan/PageTypeClan'
import clanHook from '../clan/clanHook'

interface Props {
    clanID: number
}

export default function LinkedClanExpand({ clanID }: Props) {
    const { clan, notesEpoch, updates } = clanHook(`/c/${clanID}`, false, false, { embedded: true })
    const pageType4Updates = {
        updateNotesScene: updates.updateNotesScene,
        persistNotesScene: updates.persistNotesScene,
        updateNotesName: updates.updateNotesName,
        persistNotesName: updates.persistNotesName
    }

    if (!clan) {
        return null
    }

    return (
        <>
            {clan.pages.map(page => (
                <Fragment key={page.type === 1 || page.type === 2 ? (page.key ?? page.pageID) : page.pageID}>
                    <div id={'linked-clan-' + clanID + '-sheet-' + page.pageID}>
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
                        ) : null}
                    </div>
                </Fragment>
            ))}
        </>
    )
}
