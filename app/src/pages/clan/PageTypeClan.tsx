import './PageTypeClan.css'
import { useContext } from 'react'
import {
    CLAN_HEADER_TEXT_MAX,
    CLAN_KIN_CAP,
    CLAN_KITH_CAP,
    ClanPage1
} from '@vault/common/interfaces/clan/clan'
import { textareaCaps, clampTextareaChange, holdTextareaScroll, isComposingInput } from '@vault/common/textareaLimits'
import BlankContext, { blankInk } from '../v2/contexts/BlankContext'
import EditingContext from '../v2/contexts/EditingContext'
import ClanGiftList from './ClanGiftList'
import ClanNameList from './ClanNameList'
import { ClanUpdates } from './clanHook'

interface Props {
    page: ClanPage1
    updates: ClanUpdates
}

export default function PageTypeClan({ page, updates }: Props) {
    const isBlank = useContext(BlankContext)
    const isEditing = useContext(EditingContext)

    return (
        <div className="page card page-type-clan">
            <div className="clan-left">
                <div className="clan-header">
                    <div className="clan-header-band">
                        <label className="clan-header-name">
                            <strong>Clan Name</strong>
                            {isEditing && !isBlank ? (
                                <input
                                    className="character-value"
                                    maxLength={CLAN_HEADER_TEXT_MAX}
                                    value={page.name}
                                    onChange={event => updates.setName(page.pageID, event.target.value)}
                                />
                            ) : (
                                <p className="character-value">{blankInk(isBlank, page.name)}</p>
                            )}
                        </label>
                        <label className="clan-header-capability">
                            <strong>Capability</strong>
                            <input
                                className="character-value"
                                maxLength={CLAN_HEADER_TEXT_MAX}
                                readOnly={isBlank}
                                value={blankInk(isBlank, page.capability)}
                                onChange={event => updates.setCapability(page.pageID, event.target.value)}
                                onBlur={() => updates.blurCapability(page.pageID, page.capability)}
                            />
                        </label>
                    </div>
                </div>
                <ClanGiftList
                    rows={page.gifts}
                    onCommit={(index, next) => updates.commitGift(page.pageID, index, next)}
                    onInsert={row => updates.insertGift(page.pageID, row)}
                    onBlurCell={(row, field) => updates.blurGiftCell(page.pageID, row, field)}
                />
            </div>
            <div className="clan-right">
                <div className="clan-sigil" aria-hidden="true">
                    <div className="clan-sigil-box" />
                    <h1>SIGIL</h1>
                </div>
                <ClanNameList
                    title="OTHER KITH"
                    cap={CLAN_KITH_CAP}
                    rows={page.kith}
                    onCommit={(index, next) => updates.commitKith(page.pageID, index, next)}
                    onInsert={row => updates.insertKith(page.pageID, row)}
                    onBlurCell={row => updates.blurKith(page.pageID, row)}
                />
            </div>
            <div className="clan-bottom">
                <div className="clan-treasury">
                    <h1>TREASURY</h1>
                    <textarea
                        className="character-value"
                        readOnly={isBlank}
                        value={blankInk(isBlank, page.treasury)}
                        onChange={event => {
                            const next = clampTextareaChange(event.target.value, textareaCaps.clanTreasury, isComposingInput(event))
                            updates.setTreasury(page.pageID, next)
                        }}
                        onScroll={event => holdTextareaScroll(event.currentTarget)}
                        onBlur={() => updates.blurTreasury(page.pageID, page.treasury)}
                    />
                </div>
                <ClanNameList
                    title="OTHER KIN"
                    cap={CLAN_KIN_CAP}
                    rows={page.kin}
                    onCommit={(index, next) => updates.commitKin(page.pageID, index, next)}
                    onInsert={row => updates.insertKin(page.pageID, row)}
                    onBlurCell={row => updates.blurKin(page.pageID, row)}
                />
            </div>
        </div>
    )
}
