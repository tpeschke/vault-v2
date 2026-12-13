import './SafehouseHealingChart.css'
import { ReactNode } from 'react'
import { SAFEHOUSE_FUNCTION_TEXT_MAX, SafehouseHealingRow } from '@vault/common/interfaces/safehouse/safehouse'
import { blankInk } from '../v2/contexts/BlankContext'

export const SAFEHOUSE_HEALING_CHART_ROWS = [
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

interface Props {
    healing: SafehouseHealingRow[],
    isBlank: boolean,
    isLegalCell: (index: number, column: number) => boolean,
    onChange: (index: number, column: number, value: string) => void,
    onBlur: (index: number, column: number, value: string) => void,
    overlay?: ReactNode
}

export default function SafehouseHealingChart({ healing, isBlank, isLegalCell, onChange, onBlur, overlay }: Props) {
    function healingValue(index: number, column: number): string {
        const row = healing.find(slot => slot.index === index && slot.column === column)
        return blankInk(isBlank, row?.value ?? '')
    }

    return (
        <div className="safehouse-damage-chart">
            <div className="safehouse-damage-chart-row safehouse-damage-chart-head">
                <h2>2 Weeks +</h2>
                <h2>1 Week +</h2>
                <h2>1 Week +</h2>
                <h2>1 Week +</h2>
                <h2>1 Week +</h2>
            </div>
            <div className="safehouse-damage-chart-row safehouse-damage-chart-head safehouse-damage-chart-subhead">
                <h3>6 Days + <span>Healing Source</span></h3>
                <h3>6 Days + <span>Healing Source</span></h3>
                <h3>2 Days + <span>Healing Source</span></h3>
                <h3>1 Day + <span>Healing Source</span></h3>
                <h3>0 Days + <span>Healing Source</span></h3>
            </div>
            <div className="safehouse-damage-chart-body">
                {SAFEHOUSE_HEALING_CHART_ROWS.map((row, rowIndex) => (
                    <div className="safehouse-damage-chart-row" key={rowIndex}>
                        {row.map((cell, column) => {
                            const legal = isLegalCell(rowIndex, column)
                            return (
                                <span className="safehouse-damage-chart-cell" key={column}>
                                    {legal ? (
                                        <input
                                            className="character-value"
                                            placeholder=" "
                                            maxLength={SAFEHOUSE_FUNCTION_TEXT_MAX}
                                            readOnly={isBlank}
                                            value={healingValue(rowIndex, column)}
                                            onChange={event => onChange(rowIndex, column, event.target.value)}
                                            onBlur={event => onBlur(rowIndex, column, event.target.value)}
                                        />
                                    ) : null}
                                    <span className={cell.includes('Day') ? 'safehouse-damage-day' : 'safehouse-damage-hours'}>{cell}</span>
                                </span>
                            )
                        })}
                    </div>
                ))}
                {overlay}
            </div>
        </div>
    )
}
