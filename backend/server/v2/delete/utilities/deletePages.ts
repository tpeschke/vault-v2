import query from "../../../db/database"
import deletePageType1 from "./deletePagesUtilities/deletePageType1"
import deletePageType2 from "./deletePagesUtilities/pageType2/deletePageType2"
import deletePageType3 from "./deletePagesUtilities/pageType3/deletePageType3"
import deletePageType4 from "./deletePagesUtilities/pageType4/deletePageType4"
import deletePageType5 from "./deletePagesUtilities/pageType5/deletePageType5"
import deletePageType6 from "./deletePagesUtilities/pageType6/deletePageType6"

const getPagesSQL = `select * from v2CharacterPages where characterID = $1`

interface Page {
    pagetypeid: number,
    id: number
}

export default async function deletePages(characterID: number) {
    const pages: Page[] = await query(getPagesSQL, characterID)

    return pages.map(({ pagetypeid: pageTypeID, id: pageID }) => {
        switch (pageTypeID) {
            case 1:
                return deletePageType1(pageID)
            case 2:
                return deletePageType2(pageID)
            case 3:
                return deletePageType3(pageID)
            case 4:
                return deletePageType4(pageID)
            case 5:
                return deletePageType5(pageID)
            case 6:
                return deletePageType6(pageID)
            default:
                return true
        }
    })
}