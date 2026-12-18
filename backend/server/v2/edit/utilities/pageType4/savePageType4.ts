import { NOTES_NAME_MAX, notesNameOrEmpty } from "@vault/common/interfaces/v2/page4/notesScene"
import { Page4 } from "@vault/common/interfaces/v2/pageTypes"
import query from "../../../../db/database"

const upsertNotesSQL = `insert into v2Page4Notes (pageID, scene, name) values ($1, $2, $3)
on conflict (pageID) do update set scene = excluded.scene, name = excluded.name`

export default async function savePageType4(page: Page4): Promise<void> {
    const name = notesNameOrEmpty(page.name)
    if (name.length > NOTES_NAME_MAX) {
        throw new Error('Notes sheet name is too long')
    }
    await query(upsertNotesSQL, [page.pageID, page.scene, name])
}
