import './PageTypeSafehouseStress.css'
import { FocusEvent, useContext, useState } from 'react'
import {
    SAFEHOUSE_FUNCTION_TEXT_MAX,
    SAFEHOUSE_STRESS_RESOURCES_CAP,
    SafehousePage3,
    SafehouseStressResourceRow,
    isSafehouseStressHealingCell
} from '@vault/common/interfaces/safehouse/safehouse'
import { clampTextareaChange, holdTextareaScroll, isComposingInput, textareaCaps, trimTextarea } from '@vault/common/textareaLimits'
import BlankContext, { blankInk } from '../v2/contexts/BlankContext'
import makeTempID from '../../utilities/makeTempId'
import meditatingIcon from './assets/person-meditating-solid-full.svg'
import SafehouseHealingChart from './SafehouseHealingChart'
import { SafehouseUpdates } from './safehouseHook'

interface Props {
    page: SafehousePage3,
    updates: SafehouseUpdates
}

const RESOURCES_ROWS = 18
const RESOURCES_COLUMNS = 4

export default function PageTypeSafehouseStress({ page, updates }: Props) {
    const isBlank = useContext(BlankContext)

    return (
        <div className="page card page-type-safehouse-stress">
            <h1 className="safehouse-stress-title">
                <img className="safehouse-stress-title-icon" src={meditatingIcon} alt="" />
                Stress Healing
            </h1>
            <SafehouseHealingChart
                healing={page.healing ?? []}
                isBlank={isBlank}
                isLegalCell={isSafehouseStressHealingCell}
                onChange={(index, column, value) => updates.setStressHealingRow(page.pageID, index, column, value)}
                onBlur={(index, column, value) => updates.blurStressHealingRow(page.pageID, index, column, value)}
                overlay={(
                    <StressTreasury
                        value={page.itemTreasury}
                        pageID={page.pageID}
                        isBlank={isBlank}
                        updates={updates}
                    />
                )}
            />
            <div className="safehouse-stress-bottom">
                <StressResources page={page} updates={updates} isBlank={isBlank} />
            </div>
        </div>
    )
}

function StressTreasury({
    value,
    pageID,
    isBlank,
    updates
}: {
    value: string,
    pageID: number,
    isBlank: boolean,
    updates: SafehouseUpdates
}) {
    const max = textareaCaps.safehouseItemTreasury
    const shown = blankInk(isBlank, value)
    return (
        <div className="safehouse-damage-notes safehouse-stress-treasury">
            <h1>Item Treasury</h1>
            <textarea
                className="character-value"
                placeholder=" "
                maxLength={max}
                readOnly={isBlank}
                value={shown}
                onScroll={event => holdTextareaScroll(event.currentTarget)}
                onChange={event => updates.setStress(pageID, 'itemTreasury', clampTextareaChange(event.target.value, max, isComposingInput(event)))}
                onCompositionEnd={event => updates.setStress(pageID, 'itemTreasury', trimTextarea(event.currentTarget.value, max))}
                onBlur={event => updates.blurStress(pageID, 'itemTreasury', trimTextarea(event.currentTarget.value, max))}
            />
        </div>
    )
}

function StressResources({ page, updates, isBlank }: { page: SafehousePage3, updates: SafehouseUpdates, isBlank: boolean }) {
    const rows = page.resources ?? []
    const showInsert = rows.length < SAFEHOUSE_STRESS_RESOURCES_CAP
    const [draft, setDraft] = useState('')

    function commitDraft(next: string) {
        if (next !== '') {
            updates.insertStressResource(page.pageID, { id: 0, key: makeTempID(), value: next })
            setDraft('')
            return
        }
        setDraft(next)
    }

    function blurDraft(event: FocusEvent<HTMLInputElement>) {
        commitDraft(event.target.value)
    }

    return (
        <div className="safehouse-stress-resources">
            <h1>Resources</h1>
            <div className="safehouse-stress-resources-grid">
                {[...Array(RESOURCES_COLUMNS).keys()].map(column => (
                    <div className="safehouse-stress-resources-column" key={column}>
                        {[...Array(RESOURCES_ROWS).keys()].map(row => {
                            const index = column * RESOURCES_ROWS + row
                            const existing = rows[index]
                            if (existing) {
                                return (
                                    <ResourceInput
                                        key={existing.key ?? existing.id ?? index}
                                        row={existing}
                                        listIndex={index}
                                        pageID={page.pageID}
                                        isBlank={isBlank}
                                        updates={updates}
                                    />
                                )
                            }
                            if (showInsert && index === rows.length) {
                                return (
                                    <input
                                        key="insert"
                                        className="character-value"
                                        placeholder=" "
                                        maxLength={SAFEHOUSE_FUNCTION_TEXT_MAX}
                                        readOnly={isBlank}
                                        value={draft}
                                        onChange={event => setDraft(event.target.value)}
                                        onBlur={blurDraft}
                                    />
                                )
                            }
                            return <p className="character-value" key={`leftover-${index}`}></p>
                        })}
                    </div>
                ))}
            </div>
        </div>
    )
}

function ResourceInput({
    row,
    listIndex,
    pageID,
    isBlank,
    updates
}: {
    row: SafehouseStressResourceRow,
    listIndex: number,
    pageID: number,
    isBlank: boolean,
    updates: SafehouseUpdates
}) {
    return (
        <input
            className="character-value"
            placeholder=" "
            maxLength={SAFEHOUSE_FUNCTION_TEXT_MAX}
            readOnly={isBlank}
            value={blankInk(isBlank, row.value)}
            onChange={event => updates.commitStressResource(pageID, listIndex, { ...row, value: event.target.value })}
            onBlur={() => updates.blurStressResource(pageID, row)}
        />
    )
}
