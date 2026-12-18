import './Goal.css'
import { Goal } from "@vault/common/interfaces/v2/page1/characteristicsInfo"
import { useContext } from 'react'
import EditingContext from '../../../../contexts/EditingContext'
import BlankContext, { blankInk } from '../../../../contexts/BlankContext'
import { PageType1Updates } from '../../../../hooks/interfaces/UpdateInterfaces'

interface Props {
    goals: Goal[]
    pageID: number
    updates: PageType1Updates
}

export function joinGoals(goals: Goal[] | undefined) {
    return (goals ?? []).map(row => row.goal).join(',')
}

export default function GoalDisplay({ goals, pageID, updates }: Props) {
    const isEditing = useContext(EditingContext)
    const isBlank = useContext(BlankContext)
    const value = joinGoals(goals)

    return (
        <div className="goal-v2">
            <h1>Goal</h1>
            {isEditing ?
                <input
                    className="character-value"
                    placeholder=" "
                    maxLength={500}
                    value={blankInk(isBlank, value)}
                    onChange={event => updates.updateGoal(pageID, event.target.value)}
                />
                :
                <p className="character-value">{blankInk(isBlank, value)}</p>
            }
        </div>
    )
}
