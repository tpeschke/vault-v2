import { FocusEvent, useContext, useState } from 'react'
import { CLAN_LIST_TEXT_MAX, ClanNameRow } from '@vault/common/interfaces/clan/clan'
import BlankContext, { blankInk } from '../v2/contexts/BlankContext'
import makeTempID from '../../utilities/makeTempId'

interface Props {
    title: string
    cap: number
    rows: ClanNameRow[]
    onCommit: (index: number, next: ClanNameRow) => void
    onInsert: (row: ClanNameRow) => void
    onBlurCell: (row: ClanNameRow) => void
}

export default function ClanNameList({ title, cap, rows, onCommit, onInsert, onBlurCell }: Props) {
    const isBlank = useContext(BlankContext)
    const showInsert = rows.length < cap
    const leftover = cap - rows.length - (showInsert ? 1 : 0)
    const [draft, setDraft] = useState('')

    function commitDraft(next: string) {
        if (next !== '') {
            onInsert({ id: 0, key: makeTempID(), name: next })
            setDraft('')
            return
        }
        setDraft(next)
    }

    function blurDraft(event: FocusEvent<HTMLInputElement>) {
        commitDraft(event.target.value)
    }

    return (
        <div className={title === 'OTHER KITH' || title === 'Other Kith' ? 'clan-kith' : 'clan-kin'}>
            <h1>{title}</h1>
            <div className="clan-name-list">
                {rows.map((row, index) => (
                    <span className="clan-name-row" key={row.key ?? row.id ?? index}>
                        <input
                            className="character-value"
                            placeholder=" "
                            maxLength={CLAN_LIST_TEXT_MAX}
                            readOnly={isBlank}
                            value={blankInk(isBlank, row.name)}
                            onChange={event => onCommit(index, { ...row, name: event.target.value })}
                            onBlur={() => onBlurCell(row)}
                        />
                    </span>
                ))}
                {showInsert && (
                    <span className="clan-name-row">
                        <input
                            className="character-value"
                            placeholder=" "
                            maxLength={CLAN_LIST_TEXT_MAX}
                            readOnly={isBlank}
                            value={draft}
                            onChange={event => setDraft(event.target.value)}
                            onBlur={blurDraft}
                        />
                    </span>
                )}
                {leftover > 0 && [...Array(leftover).keys()].map(index => (
                    <span className="clan-name-row" key={`leftover-${index}`}>
                        <p className="character-value"></p>
                    </span>
                ))}
            </div>
        </div>
    )
}
