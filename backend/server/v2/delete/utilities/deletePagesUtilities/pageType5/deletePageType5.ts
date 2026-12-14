import query from '../../../../../db/database'

const deleteLinkSQL = `delete from v2Page5SafehouseLink where pageID = $1`

export default async function deletePageType5(pageID: number) {
    return query(deleteLinkSQL, pageID)
}
