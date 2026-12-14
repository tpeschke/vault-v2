import { Page5 } from '../pageTypes'

export function emptyPageType5(pageID: number, safehouseID: number, name: string): Page5 {
    return {
        type: 5,
        pageID,
        safehouseID,
        name
    }
}
