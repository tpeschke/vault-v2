import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { SafehouseHomeInfo } from '@vault/common/interfaces/safehouse/safehouse'
import { safehouseApiURL } from '../../frontend-config'

interface Props {
    excludeIDs: number[]
    onPick: (safehouseID: number, name: string) => void
    onCancel: () => void
}

export default function SafehouseLinkPicker({ excludeIDs, onPick, onCancel }: Props) {
    const [queryText, setQueryText] = useState('')
    const [houses, setHouses] = useState<SafehouseHomeInfo[]>([])
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        let cancelled = false
        axios.get(safehouseApiURL).then(({ data }) => {
            if (cancelled) {
                return
            }
            setHouses(Array.isArray(data) ? data : [])
            setLoaded(true)
        }).catch(() => {
            if (!cancelled) {
                setHouses([])
                setLoaded(true)
            }
        })
        return () => {
            cancelled = true
        }
    }, [])

    const excluded = useMemo(() => new Set(excludeIDs), [excludeIDs])
    const filtered = useMemo(() => {
        const needle = queryText.trim().toLowerCase()
        return houses.filter(house => {
            if (excluded.has(house.id)) {
                return false
            }
            const label = (house.name?.trim() ? house.name : 'New Safehouse').toLowerCase()
            return !needle || label.includes(needle)
        })
    }, [houses, excluded, queryText])

    return (
        <div className="safehouse-link-picker">
            <input
                autoFocus
                className="character-value"
                value={queryText}
                placeholder="Select a safehouse"
                onChange={event => setQueryText(event.target.value)}
                onKeyDown={event => {
                    if (event.key === 'Escape') {
                        onCancel()
                    }
                }}
            />
            <ul>
                {!loaded && <li className="safehouse-link-picker-empty">Loading…</li>}
                {loaded && filtered.length === 0 && <li className="safehouse-link-picker-empty">No safehouses</li>}
                {filtered.map(house => {
                    const label = house.name?.trim() ? house.name : 'New Safehouse'
                    return (
                        <li key={house.id}>
                            <button
                                type="button"
                                className="bottom-buttons"
                                onClick={() => onPick(house.id, house.name ?? '')}
                            >{label}</button>
                        </li>
                    )
                })}
            </ul>
            <button type="button" className="primary" onClick={onCancel}>Never mind</button>
        </div>
    )
}
