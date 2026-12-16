import { Page6 } from '../pageTypes'

export function emptyPageType6(pageID: number, clanID: number, name: string): Page6 {
    return {
        type: 6,
        pageID,
        clanID,
        name
    }
}
