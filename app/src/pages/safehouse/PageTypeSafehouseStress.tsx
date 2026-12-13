import './PageTypeSafehouseStress.css'
import { useContext } from 'react'
import { SafehousePage3 } from '@vault/common/interfaces/safehouse/safehouse'
import { clampTextareaChange, holdTextareaScroll, isComposingInput, textareaCaps, trimTextarea } from '@vault/common/textareaLimits'
import BlankContext, { blankInk } from '../v2/contexts/BlankContext'
import meditatingIcon from './assets/person-meditating-solid-full.svg'
import SafehouseHealingChart from './SafehouseHealingChart'
import { SafehouseUpdates } from './safehouseHook'

interface Props {
    page: SafehousePage3,
    updates: SafehouseUpdates
}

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
                onChange={(index, column, value) => updates.setStressHealingRow(page.pageID, index, column, value)}
                onBlur={(index, column, value) => updates.blurStressHealingRow(page.pageID, index, column, value)}
                overlay={(
                    <StressPane
                        heading="Item Treasury"
                        field="itemTreasury"
                        value={page.itemTreasury}
                        max={textareaCaps.safehouseItemTreasury}
                        pageID={page.pageID}
                        isBlank={isBlank}
                        updates={updates}
                        paneClass="safehouse-stress-treasury"
                    />
                )}
            />
            <div className="safehouse-stress-bottom">
                <StressPane
                    heading="Resources"
                    field="resources"
                    value={page.resources}
                    max={textareaCaps.safehousePage3Resources}
                    pageID={page.pageID}
                    isBlank={isBlank}
                    updates={updates}
                    paneClass="safehouse-stress-resources"
                />
            </div>
        </div>
    )
}

function StressPane({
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
    field: 'itemTreasury' | 'resources',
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
                onChange={event => updates.setStress(pageID, field, clampTextareaChange(event.target.value, max, isComposingInput(event)))}
                onCompositionEnd={event => updates.setStress(pageID, field, trimTextarea(event.currentTarget.value, max))}
                onBlur={event => updates.blurStress(pageID, field, trimTextarea(event.currentTarget.value, max))}
            />
        </div>
    )
}
