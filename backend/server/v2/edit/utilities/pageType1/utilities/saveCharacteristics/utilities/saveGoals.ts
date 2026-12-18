import { Goal } from "@vault/common/interfaces/v2/page1/characteristicsInfo"
import query from "../../../../../../../db/database"

const deleteSQL = `delete from v2goals where pageID = $1 and not (id = any($2))`
const updateSQL = `update v2goals set goal = $1 where id = $2`
const insertSQL = `insert into v2goals (pageID, goal) values ($1, $2)`

export class GoalLimitError extends Error {
    constructor() {
        super('Goal is too long')
        this.name = 'GoalLimitError'
    }
}

export function joinedGoal(goals: Goal[]) {
    return (goals ?? []).map(row => row.goal).join(',')
}

export default async function saveGoals(pageID: number, goals: Goal[]) {
    const rows = goals ?? []
    const goal = joinedGoal(rows)
    if (goal.length > 500) {
        throw new GoalLimitError()
    }
    if (!goal) {
        await query(deleteSQL, [pageID, [0]])
        return
    }
    const keepID = rows[0]?.id ?? 0
    await query(deleteSQL, [pageID, [0, keepID]])
    if (keepID) {
        return query(updateSQL, [goal, keepID])
    }
    return query(insertSQL, [pageID, goal])
}
