import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { ClanHomeInfo } from '@vault/common/interfaces/clan/clan'
import { clanApiURL } from '../../frontend-config'

interface Props {
    disabled?: boolean
    onPick: (clanID: number, name: string) => void
    onCancel: () => void
}

export default function ClanLinkPicker({ disabled, onPick, onCancel }: Props) {
    const [queryText, setQueryText] = useState('')
    const [clans, setClans] = useState<ClanHomeInfo[]>([])
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        let cancelled = false
        axios.get(clanApiURL).then(({ data }) => {
            if (cancelled) {
                return
            }
            setClans(Array.isArray(data) ? data : [])
            setLoaded(true)
        }).catch(() => {
            if (!cancelled) {
                setClans([])
                setLoaded(true)
            }
        })
        return () => {
            cancelled = true
        }
    }, [])

    const filtered = useMemo(() => {
        const needle = queryText.trim().toLowerCase()
        return clans.filter(clan => {
            const label = (clan.name?.trim() ? clan.name : 'New Clan').toLowerCase()
            return !needle || label.includes(needle)
        })
    }, [clans, queryText])

    if (disabled) {
        return (
            <div className="clan-link-picker">
                <p className="clan-link-picker-empty">This character already has a clan.</p>
                <button type="button" className="primary" onClick={onCancel}>Never mind</button>
            </div>
        )
    }

    return (
        <div className="clan-link-picker">
            <input
                autoFocus
                className="character-value"
                value={queryText}
                placeholder="Select a clan"
                onChange={event => setQueryText(event.target.value)}
                onKeyDown={event => {
                    if (event.key === 'Escape') {
                        onCancel()
                    }
                }}
            />
            <ul>
                {!loaded && <li className="clan-link-picker-empty">Loading…</li>}
                {loaded && filtered.length === 0 && <li className="clan-link-picker-empty">No clans</li>}
                {filtered.map(clan => {
                    const label = clan.name?.trim() ? clan.name : 'New Clan'
                    return (
                        <li key={clan.id}>
                            <button
                                type="button"
                                className="bottom-buttons"
                                onClick={() => onPick(clan.id, clan.name ?? '')}
                            >{label}</button>
                        </li>
                    )
                })}
            </ul>
            <button type="button" className="primary" onClick={onCancel}>Never mind</button>
        </div>
    )
}
