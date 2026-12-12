import './PageTypeSafehouseDamage.css'
import { FocusEvent, useContext, useState } from 'react'
import { SAFEHOUSE_FUNCTION_TEXT_MAX, SAFEHOUSE_INCOME_CAP, SafehousePage2 } from '@vault/common/interfaces/safehouse/safehouse'
import { clampTextareaChange, holdTextareaScroll, isComposingInput, textareaCaps, trimTextarea } from '@vault/common/textareaLimits'
import BlankContext, { blankInk } from '../v2/contexts/BlankContext'
import makeTempID from '../../utilities/makeTempId'
import { SafehouseUpdates } from './safehouseHook'

interface Props {
    page: SafehousePage2,
    updates: SafehouseUpdates
}

const CHART_ROWS = [
    ['24 Hours', '24 Hours', '24 Hours', '24 Hours', '24 Hours'],
    ['18 Hours', '21 Hours', '23 Hours', '23 Hours', '23 Hours'],
    ['12 Hours', '18 Hours', '22 Hours', '22 Hours', '22 Hours'],
    ['6 Hours', '15 Hours', '21 Hours', '21 Hours', '21 Hours'],
    ['5 Days +', '12 Hours', '20 Hours', '20 Hours', '20 Hours'],
    ['24 Hours', '9 Hours', '19 Hours', '19 Hours', '19 Hours'],
    ['18 Hours', '6 Hours', '18 Hours', '18 Hours', '18 Hours'],
    ['12 Hours', '3 Hours', '17 Hours', '17 Hours', '17 Hours'],
    ['6 Hours', '5 Days +', '16 Hours', '16 Hours', '16 Hours'],
    ['4 Days +', '24 Hours', '15 Hours', '15 Hours', '15 Hours'],
    ['24 Hours', '21 Hours', '14 Hours', '14 Hours', '14 Hours'],
    ['18 Hours', '18 Hours', '13 Hours', '13 Hours', '13 Hours'],
    ['12 Hours', '15 Hours', '12 Hours', '12 Hours', '12 Hours'],
    ['6 Hours', '12 Hours', '11 Hours', '11 Hours', '11 Hours'],
    ['3 Days +', '9 Hours', '10 Hours', '10 Hours', '10 Hours'],
    ['24 Hours', '6 Hours', '9 Hours', '9 Hours', '9 Hours'],
    ['18 Hours', '3 Hours', '8 Hours', '8 Hours', '8 Hours'],
    ['12 Hours', '4 Days +', '7 Hours', '7 Hours', '7 Hours'],
    ['6 Hours', '24 Hours', '6 Hours', '6 Hours', '6 Hours'],
    ['2 Days +', '21 Hours', '5 Hours', '5 Hours', '5 Hours'],
    ['24 Hours', '18 Hours', '4 Hours', '4 Hours', '4 Hours'],
    ['18 Hours', '15 Hours', '3 Hours', '3 Hours', '3 Hours'],
    ['12 Hours', '12 Hours', '2 Hours', '2 Hours', '2 Hours'],
    ['6 Hours', '9 Hours', '1 Hour', '1 Hour', '1 Hour'],
    ['1 Day +', '6 Hours', '', '', ''],
    ['24 Hours', '3 Hours', '', '', ''],
    ['18 Hours', '3 Days +', '', '', ''],
    ['12 Hours', '24 Hours', '', '', ''],
    ['6 Hours', '21 Hours', '', '', ''],
    ['0 Days +', '18 Hours', '', '', ''],
    ['24 Hours', '15 Hours', '', '', ''],
    ['18 Hours', '12 Hours', '', '', ''],
    ['12 Hours', '9 Hours', '', '', ''],
    ['6 Hours', '6 Hours', '', '', ''],
    ['', '3 Hours', '', '', '']
]

const HEALING_HEADINGS = [4, 9, 14, 19, 24, 29]

function healingSlot(rowIndex: number): number | null {
    if (HEALING_HEADINGS.includes(rowIndex)) {
        return null
    }
    return rowIndex - HEALING_HEADINGS.filter(index => index < rowIndex).length
}

const emptyIncome = {
    source: '',
    amount: '',
    lastAccounting: ''
}

function incomeHasContent(row: typeof emptyIncome) {
    return row.source !== '' || row.amount !== '' || row.lastAccounting !== ''
}

export default function PageTypeSafehouseDamage({ page, updates }: Props) {
    const isBlank = useContext(BlankContext)
    const healing = page.healing ?? []

    function healingValue(index: number): string {
        const row = healing.find(slot => slot.index === index)
        return blankInk(isBlank, row?.value ?? '')
    }

    return (
        <div className="page card page-type-safehouse-damage">
            <h1 className="safehouse-damage-title">Damage Healing</h1>
            <div className="safehouse-damage-chart">
                <div className="safehouse-damage-chart-row safehouse-damage-chart-head">
                    <span>2 Weeks +</span>
                    <span>1 Week +</span>
                    <span>1 Week +</span>
                    <span>1 Week +</span>
                    <span>1 Week +</span>
                </div>
                <div className="safehouse-damage-chart-row safehouse-damage-chart-head safehouse-damage-chart-subhead">
                    <span>6 Days + <strong>Healing Source</strong></span>
                    <span>6 Days + <strong>Healing</strong></span>
                    <span>2 Days + <strong>Healing</strong></span>
                    <span>1 Day + <strong>Healing</strong></span>
                    <span>0 Days + <strong>Healing</strong></span>
                </div>
                <div className="safehouse-damage-chart-body">
                    {CHART_ROWS.map((row, rowIndex) => {
                        const slot = healingSlot(rowIndex)
                        return (
                            <div className="safehouse-damage-chart-row" key={rowIndex}>
                                <span className="safehouse-damage-source-cell">
                                    {slot === null ? (
                                        <span className="safehouse-damage-day">{row[0]}</span>
                                    ) : (
                                        <>
                                            <input
                                                className="character-value"
                                                placeholder=" "
                                                maxLength={SAFEHOUSE_FUNCTION_TEXT_MAX}
                                                readOnly={isBlank}
                                                value={healingValue(slot)}
                                                onChange={event => updates.setHealingRow(page.pageID, slot, event.target.value)}
                                                onBlur={event => updates.blurHealingRow(page.pageID, slot, event.target.value)}
                                            />
                                            <span className="safehouse-damage-hours">{row[0]}</span>
                                        </>
                                    )}
                                </span>
                                {row.slice(1).map((cell, cellIndex) => (
                                    <span
                                        key={cellIndex}
                                        className={cell.includes('Day') ? 'safehouse-damage-day' : 'safehouse-damage-hours'}
                                    >{cell}</span>
                                ))}
                            </div>
                        )
                    })}
                    <DamagePane
                        heading="Resources"
                        field="resources"
                        value={page.resources}
                        max={textareaCaps.safehouseResources}
                        pageID={page.pageID}
                        isBlank={isBlank}
                        updates={updates}
                        paneClass="safehouse-damage-resources"
                    />
                </div>
            </div>
            <div className="safehouse-damage-bottom">
                <DamagePane
                    heading="NPCs"
                    field="npcs"
                    value={page.npcs}
                    max={textareaCaps.safehouseNpcs}
                    pageID={page.pageID}
                    isBlank={isBlank}
                    updates={updates}
                    paneClass="safehouse-damage-npcs"
                />
                <IncomeSources page={page} updates={updates} isBlank={isBlank} />
            </div>
        </div>
    )
}

function DamagePane({
    heading,
    field,
    value,
    max,
    pageID,
    isBlank,
    updates,
    paneClass
}: {
    heading: string,
    field: 'npcs' | 'resources',
    value: string,
    max: number,
    pageID: number,
    isBlank: boolean,
    updates: SafehouseUpdates,
    paneClass: string
}) {
    const shown = blankInk(isBlank, value)
    return (
        <div className={`safehouse-damage-notes ${paneClass}`}>
            <h1>{heading}</h1>
            <textarea
                className="character-value"
                placeholder=" "
                maxLength={max}
                readOnly={isBlank}
                value={shown}
                onScroll={event => holdTextareaScroll(event.currentTarget)}
                onChange={event => updates.setDamage(pageID, field, clampTextareaChange(event.target.value, max, isComposingInput(event)))}
                onCompositionEnd={event => updates.setDamage(pageID, field, trimTextarea(event.currentTarget.value, max))}
                onBlur={event => updates.blurDamage(pageID, field, trimTextarea(event.currentTarget.value, max))}
            />
        </div>
    )
}

function IncomeSources({ page, updates, isBlank }: { page: SafehousePage2, updates: SafehouseUpdates, isBlank: boolean }) {
    const rows = page.income ?? []
    const showInsert = rows.length < SAFEHOUSE_INCOME_CAP
    const leftover = SAFEHOUSE_INCOME_CAP - rows.length - (showInsert ? 1 : 0)
    const [draft, setDraft] = useState(emptyIncome)

    function commitDraft(next: typeof emptyIncome) {
        if (incomeHasContent(next)) {
            updates.insertIncome(page.pageID, { id: 0, key: makeTempID(), ...next })
            setDraft(emptyIncome)
            return
        }
        setDraft(next)
    }

    function blurDraft(field: 'source' | 'amount' | 'lastAccounting', event: FocusEvent<HTMLInputElement>) {
        commitDraft({ ...draft, [field]: event.target.value })
    }

    return (
        <div className="safehouse-damage-income">
            <h1>Income Sources</h1>
            <div className="safehouse-income-headers">
                <span>Source</span>
                <span>Amount</span>
                <span>Last Accounting</span>
            </div>
            <div className="safehouse-income-list">
                {rows.map((row, index) => (
                    <span className="safehouse-income-row" key={row.key ?? row.id ?? index}>
                        {(['source', 'amount', 'lastAccounting'] as const).map(field => (
                            <input
                                key={field}
                                className="character-value"
                                placeholder=" "
                                maxLength={SAFEHOUSE_FUNCTION_TEXT_MAX}
                                readOnly={isBlank}
                                value={blankInk(isBlank, row[field])}
                                onChange={event => updates.commitIncome(page.pageID, index, { ...row, [field]: event.target.value })}
                                onBlur={() => updates.blurIncomeCell(page.pageID, row, field)}
                            />
                        ))}
                    </span>
                ))}
                {showInsert && (
                    <span className="safehouse-income-row">
                        {(['source', 'amount', 'lastAccounting'] as const).map(field => (
                            <input
                                key={field}
                                className="character-value"
                                placeholder=" "
                                maxLength={SAFEHOUSE_FUNCTION_TEXT_MAX}
                                readOnly={isBlank}
                                value={draft[field]}
                                onChange={event => setDraft({ ...draft, [field]: event.target.value })}
                                onBlur={event => blurDraft(field, event)}
                            />
                        ))}
                    </span>
                )}
                {leftover > 0 && [...Array(leftover).keys()].map(index => (
                    <span className="safehouse-income-row" key={`leftover-${index}`}>
                        <p className="character-value"></p>
                        <p className="character-value"></p>
                        <p className="character-value"></p>
                    </span>
                ))}
            </div>
        </div>
    )
}
