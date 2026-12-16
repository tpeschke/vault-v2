import { FocusEvent, useContext, useState } from 'react'
import { CLAN_GIFT_CAP, CLAN_LIST_TEXT_MAX, ClanGiftRow } from '@vault/common/interfaces/clan/clan'
import BlankContext, { blankInk } from '../v2/contexts/BlankContext'
import makeTempID from '../../utilities/makeTempId'

interface Props {
    rows: ClanGiftRow[]
    onCommit: (index: number, next: ClanGiftRow) => void
    onInsert: (row: ClanGiftRow) => void
    onBlurCell: (row: ClanGiftRow, field: 'gift' | 'because') => void
}

const emptyDraft = { gift: '', because: '' }

export default function ClanGiftList({ rows, onCommit, onInsert, onBlurCell }: Props) {
    const isBlank = useContext(BlankContext)
    const showInsert = rows.length < CLAN_GIFT_CAP
    const leftover = CLAN_GIFT_CAP - rows.length - (showInsert ? 1 : 0)
    const [draft, setDraft] = useState(emptyDraft)

    function commitDraft(next: typeof emptyDraft) {
        if (next.gift !== '' || next.because !== '') {
            onInsert({ id: 0, key: makeTempID(), ...next })
            setDraft(emptyDraft)
            return
        }
        setDraft(next)
    }

    function blurDraft(field: 'gift' | 'because', event: FocusEvent<HTMLInputElement>) {
        commitDraft({ ...draft, [field]: event.target.value })
    }

    return (
        <div className="clan-gifts">
            <div className="clan-gifts-headers">
                <h1>Gifts</h1>
                <h1>...because</h1>
            </div>
            <div className="clan-gift-list">
                {rows.map((row, index) => (
                    <span className="clan-gift-row" key={row.key ?? row.id ?? index}>
                        <input
                            className="character-value"
                            placeholder=" "
                            maxLength={CLAN_LIST_TEXT_MAX}
                            readOnly={isBlank}
                            value={blankInk(isBlank, row.gift)}
                            onChange={event => onCommit(index, { ...row, gift: event.target.value })}
                            onBlur={() => onBlurCell(row, 'gift')}
                        />
                        <input
                            className="character-value"
                            placeholder=" "
                            maxLength={CLAN_LIST_TEXT_MAX}
                            readOnly={isBlank}
                            value={blankInk(isBlank, row.because)}
                            onChange={event => onCommit(index, { ...row, because: event.target.value })}
                            onBlur={() => onBlurCell(row, 'because')}
                        />
                    </span>
                ))}
                {showInsert && (
                    <span className="clan-gift-row">
                        <input
                            className="character-value"
                            placeholder=" "
                            maxLength={CLAN_LIST_TEXT_MAX}
                            readOnly={isBlank}
                            value={draft.gift}
                            onChange={event => setDraft({ ...draft, gift: event.target.value })}
                            onBlur={event => blurDraft('gift', event)}
                        />
                        <input
                            className="character-value"
                            placeholder=" "
                            maxLength={CLAN_LIST_TEXT_MAX}
                            readOnly={isBlank}
                            value={draft.because}
                            onChange={event => setDraft({ ...draft, because: event.target.value })}
                            onBlur={event => blurDraft('because', event)}
                        />
                    </span>
                )}
                {leftover > 0 && [...Array(leftover).keys()].map(index => (
                    <span className="clan-gift-row" key={`leftover-${index}`}>
                        <p className="character-value"></p>
                        <p className="character-value"></p>
                    </span>
                ))}
            </div>
        </div>
    )
}
