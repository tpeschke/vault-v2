import { Page5 } from '@vault/common/interfaces/v2/pageTypes'
import query from '../../../db/database'

const existingPageSQL = `select id from v2CharacterPages where id = $1 and characterID = $2`
const updatePageIndexSQL = `update v2CharacterPages set index = $1 where id = $2`
const insertPageType5SQL = `insert into v2CharacterPages (index, pageTypeID, characterID) values ($1, 5, $2) returning id`
const upsertLinkSQL = `insert into v2Page5SafehouseLink (pageID, safehouseID) values ($1, $2)
on conflict (pageID) do update set safehouseID = excluded.safehouseID`
const safehouseExistsSQL = `select id from safehouses where id = $1`

export default async function persistPageType5(characterID: number, page: Page5, arrayIndex: number): Promise<void> {
    const exists = await query(safehouseExistsSQL, page.safehouseID)
    if (!exists.length) {
        return
    }

    let pageID = page.pageID
    if (pageID > 0) {
        const existing = await query(existingPageSQL, [pageID, characterID])
        if (existing.length) {
            await query(updatePageIndexSQL, [arrayIndex, pageID])
            await query(upsertLinkSQL, [pageID, page.safehouseID])
            return
        }
    }

    const minted = await query(insertPageType5SQL, [arrayIndex, characterID])
    const id = minted[0]?.id
    if (typeof id !== 'number' || id <= 0) {
        throw new Error('persistPageType5: insert returned no id')
    }
    pageID = id
    await query(upsertLinkSQL, [pageID, page.safehouseID])
}
