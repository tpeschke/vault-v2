import query from '../../../../../db/database'

const deleteLinkSQL = `delete from v2Page6ClanLink where pageID = $1`

export default async function deletePageType6(pageID: number) {
    return query(deleteLinkSQL, pageID)
}
