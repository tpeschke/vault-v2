import { CharacterVersion2 } from '@vault/common/interfaces/characterInterfaces'
import { PageV2 } from '@vault/common/interfaces/v2/pageTypes'
import { textareaCaps, textareaCharCount, TextareaLimitError } from '@vault/common/textareaLimits'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'
import { getCharacterOwnerID } from '../view/assembleV2Character/utilities/ownerInfo'
import { getV2Character, ViewRequest } from '../view/viewV2CharacterController'
import savePages from './utilities/savePages'
import notesScenesWithinCap from './utilities/pageType4/notesScenesWithinCap'
import { NOTES_NAME_MAX, NOTES_NAME_TOO_LONG } from '@vault/common/interfaces/v2/page4/notesScene'
import { GoalLimitError, joinedGoal } from './utilities/pageType1/utilities/saveCharacteristics/utilities/saveGoals'
import { SHEET_PAGE_CAP_MESSAGE, SHEET_PAGE_MAX, sheetPageCount } from '@vault/common/interfaces/v2/sheetPageCap'
import { deleteOmittedPages, omittedPageIDs, omittedPagesRemain } from './utilities/deleteOmittedPages'

const countType1PagesSQL = `select id from v2CharacterPages where characterID = $1 and pageTypeID = 1`
const countType2PagesSQL = `select id from v2CharacterPages where characterID = $1 and pageTypeID = 2`
const countType3PagesSQL = `select id from v2CharacterPages where characterID = $1 and pageTypeID = 3`
const countType4PagesSQL = `select id from v2CharacterPages where characterID = $1 and pageTypeID = 4`
const countType5PagesSQL = `select id from v2CharacterPages where characterID = $1 and pageTypeID = 5`
const countType6PagesSQL = `select id from v2CharacterPages where characterID = $1 and pageTypeID = 6`

interface EditRequest extends Request {
    params: {
        characterID: string
    },
    body: CharacterVersion2
}

function postedTextareaTooLong(pages: PageV2[]) {
    return pages.some(page => {
        if (page.type === 1) {
            return textareaCharCount(page.favor.divineRelationship ?? '') > textareaCaps.divineRelationship
                || textareaCharCount(page.combatInfo.defenses.notes ?? '') > textareaCaps.defenseNotes
                || page.combatInfo.attacks.some(attack => textareaCharCount(attack.notes ?? '') > textareaCaps.attackNotes)
        }
        if (page.type === 2) {
            return textareaCharCount(page.generalSkillNotes ?? '') > textareaCaps.generalSkillNotes
                || textareaCharCount(page.combatSkillNotes ?? '') > textareaCaps.combatSkillNotes
                || textareaCharCount(page.abilities ?? '') > textareaCaps.abilities
                || textareaCharCount(page.burdens ?? '') > textareaCaps.burdens
        }
        if (page.type === 3) {
            return textareaCharCount(page.contacts ?? '') > textareaCaps.page3Contacts
                || textareaCharCount(page.notes ?? '') > textareaCaps.page3Notes
        }
        return false
    })
}

export async function editV2Character(request: EditRequest, response: Response) {
    const characterID = +request.params.characterID
    const { pages } = request.body

    const ownerID = await getCharacterOwnerID(characterID)

    if (ownerID === request.user?.id) {
        if (sheetPageCount(pages) > SHEET_PAGE_MAX) {
            checkForContentTypeBeforeSending(response, { message: SHEET_PAGE_CAP_MESSAGE })
            return
        }
        if (!pages.some(page => page.type === 1)) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
        const linkedSafehouseIDs = pages.filter(page => page.type === 5).map(page => page.type === 5 ? page.safehouseID : 0)
        if (new Set(linkedSafehouseIDs).size !== linkedSafehouseIDs.length) {
            checkForContentTypeBeforeSending(response, { message: 'That safehouse is already linked' })
            return
        }
        const linkedClanPages = pages.filter(page => page.type === 6)
        if (linkedClanPages.length > 1) {
            checkForContentTypeBeforeSending(response, { message: 'A character may only link one clan' })
            return
        }
        if (!notesScenesWithinCap(pages)) {
            checkForContentTypeBeforeSending(response, { message: 'Notes sheet is limited to 100 MB' })
            return
        }
        if (pages.some(page => page.type === 4 && typeof page.name === 'string' && page.name.length > NOTES_NAME_MAX)) {
            checkForContentTypeBeforeSending(response, { message: NOTES_NAME_TOO_LONG })
            return
        }
        const postedLinkIDs = linkedSafehouseIDs.filter(id => id > 0)
        const existingHouses = postedLinkIDs.length
            ? await query(`select id from safehouses where id = any($1::int[])`, [postedLinkIDs])
            : []
        const existingHouseIDs = new Set(existingHouses.map((row: { id: number }) => Number(row.id)))
        const linkedClanIDs = linkedClanPages.map(page => page.type === 6 ? page.clanID : 0).filter(id => id > 0)
        const existingClans = linkedClanIDs.length
            ? await query(`select id from clans where id = any($1::int[])`, [linkedClanIDs])
            : []
        const existingClanIDs = new Set(existingClans.map((row: { id: number }) => Number(row.id)))
        const pagesForSave = pages.filter(page => {
            if (page.type === 5) {
                return existingHouseIDs.has(page.safehouseID)
            }
            if (page.type === 6) {
                return existingClanIDs.has(page.clanID)
            }
            return true
        })
        const omittedIDs = await omittedPageIDs(characterID, pagesForSave)
        if (postedTextareaTooLong(pagesForSave)) {
            checkForContentTypeBeforeSending(response, { message: 'Text is too long' })
            return
        }
        if (pagesForSave.some(page => page.type === 1 && joinedGoal(page.characteristicsInfo.goals).length > 500)) {
            checkForContentTypeBeforeSending(response, { message: 'Goal is too long' })
            return
        }
        try {
            await savePages(characterID, pagesForSave)
        } catch (error) {
            if (error instanceof TextareaLimitError) {
                checkForContentTypeBeforeSending(response, { message: 'Text is too long' })
                return
            }
            if (error instanceof GoalLimitError) {
                checkForContentTypeBeforeSending(response, { message: 'Goal is too long' })
                return
            }
            throw error
        }
        await deleteOmittedPages(characterID, omittedIDs)
        if (await omittedPagesRemain(characterID, omittedIDs)) {
            checkForContentTypeBeforeSending(response, { message: "Pages weren't able to be removed" })
            return
        }
        const storedType1 = await query(countType1PagesSQL, characterID)
        const storedType2 = await query(countType2PagesSQL, characterID)
        const storedType3 = await query(countType3PagesSQL, characterID)
        const storedType4 = await query(countType4PagesSQL, characterID)
        const storedType5 = await query(countType5PagesSQL, characterID)
        const storedType6 = await query(countType6PagesSQL, characterID)
        const postedType1 = pagesForSave.filter(page => page.type === 1).length
        const postedType2 = pagesForSave.filter(page => page.type === 2).length
        const postedType3 = pagesForSave.filter(page => page.type === 3).length
        const postedType4 = pagesForSave.filter(page => page.type === 4).length
        const postedType5 = pagesForSave.filter(page => page.type === 5).length
        const postedType6 = pagesForSave.filter(page => page.type === 6).length
        if (storedType1.length < postedType1 || storedType2.length < postedType2 || storedType3.length < postedType3 || storedType4.length < postedType4 || storedType5.length < postedType5 || storedType6.length < postedType6) {
            checkForContentTypeBeforeSending(response, { message: 'Could not save all sheets' })
            return
        }
        getV2Character(request as ViewRequest, response)
    } else {
        checkForContentTypeBeforeSending(response, { message: "You don't own this character" })
    }
}
