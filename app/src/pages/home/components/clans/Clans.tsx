import './Clans.css'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ClanHomeInfo } from '@vault/common/interfaces/clan/clan'
import { getUserPatreon, isOwner } from '../../../../redux/slices/userSlice'
import { cacheClan, ClanCacheMap } from '../../../../redux/slices/characterCacheSlice'
import { clanApiURL } from '../../../../frontend-config'
import { DeleteClanFunction } from '../../../../hooks/UsersClansHook'

interface Props {
    clans: ClanHomeInfo[] | null
    onAdd: () => void
    onDelete: DeleteClanFunction
}

function displayName(name: string) {
    return name.trim() ? name : 'New Clan'
}

function ClanRow({ clan, onDelete }: { clan: ClanHomeInfo, onDelete: DeleteClanFunction }) {
    const { id, name, otherPageType1Names, linkedCharacterNames } = clan
    const extras = otherPageType1Names ?? []
    const linkedCharacters = linkedCharacterNames ?? []
    const shown = displayName(name)
    const [confirmDelete, setConfirmDelete] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const cache: ClanCacheMap = useSelector((state: { charactersCache: { characterCache: { clan: ClanCacheMap } } }) => state.charactersCache.characterCache.clan)
    const [timeOutID, setTimeOutID] = useState<ReturnType<typeof setTimeout> | null>(null)

    function preload(clanID: number) {
        if (timeOutID) {
            clearTimeout(timeOutID)
        }
        setTimeOutID(setTimeout(() => {
            if (!cache[clanID]) {
                dispatch(cacheClan({
                    id: clanID,
                    clanInfo: axios.get(clanApiURL + '/' + clanID).then(({ data }) => data)
                }))
            }
        }, 100))
    }

    return (
        <div
            onMouseEnter={() => preload(id)}
            onMouseLeave={() => {
                if (timeOutID) {
                    clearTimeout(timeOutID)
                }
            }}
            onClick={() => navigate(`/c/${id}`)}
        >
            <div className="catalog-name">
                <strong>{shown}</strong>
            </div>
            {extras.length > 0 ? (
                <span
                    data-tooltip-id="my-tooltip"
                    data-tooltip-content={extras.map(extraName => extraName.trim() ? extraName : 'New Clan').join('\n')}
                >
                    <i className="fa-solid fa-flag-swallowtail"></i>
                </span>
            ) : (
                <span></span>
            )}
            {linkedCharacters.length > 0 ? (
                <span
                    data-tooltip-id="my-tooltip"
                    data-tooltip-content={linkedCharacters.map(characterName => characterName.trim() ? characterName : 'New Character').join('\n')}
                >
                    <i className="fa-solid fa-user"></i>
                </span>
            ) : (
                <span></span>
            )}
            {!confirmDelete && (
                <button className="transparent-warn" onClick={event => { event.stopPropagation(); setConfirmDelete(true) }} data-tooltip-id="my-tooltip" data-tooltip-content={`Delete ${shown}`}>
                    <i className="fa-solid fa-trash"></i>
                </button>
            )}
            {!!confirmDelete && (
                <>
                    <button data-tooltip-id="my-tooltip" data-tooltip-content={`Yes, delete ${shown}`} onClick={event => { event.stopPropagation(); onDelete(id) }} className="warn">
                        <i className="fa-solid fa-trash-check"></i>
                    </button>
                    <button data-tooltip-id="my-tooltip" data-tooltip-content="Never mind" className="primary" onClick={event => { event.stopPropagation(); setConfirmDelete(false) }}>
                        <i className="fa-solid fa-rotate-left"></i>
                    </button>
                </>
            )}
        </div>
    )
}

function ClanFooter({ count, onAdd }: { count: number, onAdd: () => void }) {
    const usersPatreon = useSelector(getUserPatreon)
    const userIsOwner = useSelector(isOwner)
    const limit = (usersPatreon * 20) + 10
    const userIsAtLimit = !userIsOwner && count >= limit

    return (
        <div className="home-footer-shell">
            {!userIsAtLimit && (
                <button onClick={onAdd} className="secondary" data-tooltip-id="my-tooltip" data-tooltip-content="Add New Clan">
                    <i className="fa-solid fa-flag-swallowtail"></i>
                    <i className="fa-solid fa-plus"></i>
                </button>
            )}
            {userIsAtLimit && (
                <button className="disabled" data-tooltip-id="my-tooltip" data-tooltip-content="You're unable to add a new Clan. Upgrade Your Patreon For More.">
                    <i className="fa-solid fa-plus"></i>
                </button>
            )}
            <h2 data-tooltip-id="my-tooltip" data-tooltip-content="Clan Limit. Upgrade Your Patreon For More.">{count}/{userIsOwner ? '∞' : limit}</h2>
        </div>
    )
}

export default function Clans({ clans, onAdd, onDelete }: Props) {
    if (!clans) {
        return null
    }
    return (
        <div className="clans-block">
            {clans.length > 0 ? (
                <div className="clan-rows">
                    {clans.map(clan => (
                        <ClanRow key={clan.id} clan={clan} onDelete={onDelete} />
                    ))}
                </div>
            ) : (
                <div className="no-characters-shell">
                    <h2>You Have No Clans</h2>
                </div>
            )}
            <ClanFooter count={clans.length} onAdd={onAdd} />
        </div>
    )
}
