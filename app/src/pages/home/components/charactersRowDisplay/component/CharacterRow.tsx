import '../CharacterRowsDisplay.css'
import { CharacterHomeInfo, CharacterVersion1 } from "@vault/common/interfaces/characterInterfaces"
import { useState } from 'react'
import { useNavigate } from "react-router-dom"
import { DeleteCharacterFunction } from '../../../../../hooks/UsersCharactersHook'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { cacheCharacterV1, cacheCharacterV2, CharacterCache } from '../../../../../redux/slices/characterCacheSlice'
import { viewURL, viewV2URL } from '../../../../../frontend-config'

interface Props {
    character: CharacterHomeInfo,
    deleteCharacter: DeleteCharacterFunction,
    viewRoute: 'v' | 'view'
}

export default function CharacterRow({ character, deleteCharacter, viewRoute }: Props) {
    const { id, name, ancestry, class: primaryClass, subclass, level, otherPageType1Names, linkedSafehouseNames, linkedClanName } = character
    const extraNames = otherPageType1Names ?? []
    const linkedNames = linkedSafehouseNames ?? []
    const clanName = linkedClanName ?? null

    const [confirmDelete, setConfirmDelete] = useState(false)

    const navigate = useNavigate()
    const dispatch = useDispatch()

    function goToCharacter(characterID: number) {
        navigate(`/${viewRoute}/${characterID}`)
    }

    function toggleCheckDelete(event: any) {
        event.stopPropagation()
        setConfirmDelete(!confirmDelete)
    }

    function removeCharacter(event: any, characterID: number) {
        event.stopPropagation()
        deleteCharacter(characterID)
    }

    const cache: CharacterCache = useSelector(({ charactersCache }: any) => charactersCache.characterCache)
    const [timeOutID, setTimeOutID] = useState<any | null>(null)

    function preloadCharacterInfo(characterID: number) {
        clearTimeout(timeOutID)
        setTimeOutID(setTimeout(() => {
            if (viewRoute === 'view' && !cache[1][characterID]) {
                dispatch(cacheCharacterV1({
                    id: characterID,
                    version: 1,
                    characterInfo: axios.get(viewURL + characterID).then(({ data }) => data)
                }))
            } else if (viewRoute === 'v' && !cache[2][characterID]) {
                dispatch(cacheCharacterV2({
                    id: characterID,
                    version: 2,
                    characterInfo: axios.get(viewV2URL + characterID).then(({ data }) => data)
                }))
            }
        }, 100))
    }

    return (
        <div onMouseEnter={_ => preloadCharacterInfo(id)} onMouseLeave={_ => clearTimeout(timeOutID)} onClick={_ => goToCharacter(id)}>
            <div className="catalog-name">
                <strong>{name ?? '?'}</strong>
            </div>
            <p>{ancestry ? ancestry : '?'}</p>
            <p>{primaryClass ? primaryClass : '?'} / {subclass ? subclass : '?'}</p>
            <p>lvl {level ? level : '?'}</p>
            {extraNames.length > 0 ? (
                <span
                    data-tooltip-id="my-tooltip"
                    data-tooltip-content={extraNames.map(extraName => extraName.trim() ? extraName : 'New Character').join('\n')}
                >
                    <i className="fa-solid fa-user"></i>
                </span>
            ) : (
                <span></span>
            )}
            {linkedNames.length > 0 ? (
                <span
                    data-tooltip-id="my-tooltip"
                    data-tooltip-content={linkedNames.map(linkedName => linkedName.trim() ? linkedName : 'New Safehouse').join('\n')}
                >
                    <i className="fa-solid fa-house-heart"></i>
                </span>
            ) : (
                <span></span>
            )}
            {clanName !== null && clanName !== undefined ? (
                <span
                    data-tooltip-id="my-tooltip"
                    data-tooltip-content={clanName.trim() ? clanName : 'New Clan'}
                >
                    <i className="fa-solid fa-flag-swallowtail"></i>
                </span>
            ) : (
                <span></span>
            )}
            {!confirmDelete && <button className='transparent-warn' onClick={toggleCheckDelete} data-tooltip-id="my-tooltip" data-tooltip-content={`Delete ${name ?? '?'}`}><i className="fa-solid fa-trash"></i></button>}
            {!!confirmDelete && (
                <>
                    <button data-tooltip-id="my-tooltip" data-tooltip-content={`Yes, delete ${name ?? '?'}`} onClick={event => removeCharacter(event, id)} className='warn'><i className="fa-solid fa-trash-check"></i></button>
                    <button data-tooltip-id="my-tooltip" data-tooltip-content='Never mind' className='primary' onClick={toggleCheckDelete}><i className="fa-solid fa-rotate-left"></i></button>
                </>
            )}
        </div>
    )
}