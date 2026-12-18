import { CharacterVersion2 } from "@vault/common/interfaces/characterInterfaces"
import { Emotion, SocialSkillSuites } from "@vault/common/interfaces/v2/page1/characteristicsInfo"
import { Favor } from "@vault/common/interfaces/v2/page1/favor"
import { Attack, Defense } from "@vault/common/interfaces/v2/page1/combatInfo"
import { Stats } from "@vault/common/interfaces/v2/page1/statsInterface"
import { ViewPersistAttribute } from "@vault/common/interfaces/v2/page1/viewPersist"
import { Damage, SelfDoubt, Stress } from "@vault/common/interfaces/v2/page1/vitals"
import { Dispatch } from "redux"
import { updateCatalogInfo } from "../../../../redux/slices/usersCharactersSlice"
import { Page1 } from "@vault/common/interfaces/v2/pageTypes"
import { Page3Coinage, Page3Relationship } from "@vault/common/interfaces/v2/page3/page3Interfaces"
import { Page3GearValue, Page3RelationshipDeleteValue, Page3RelationshipPValue, Page3RelationshipRValue, Page3RelationshipValue } from "@vault/common/interfaces/v2/page1/viewPersist"
import { PageGutterUpdates, PageType1Updates, PageType2Updates, PageType3Updates, PageType4Updates } from "../interfaces/UpdateInterfaces"
import {
    addPageAfter as insertPageAfter,
    addPageType2After as insertPageType2After,
    addPageType3After as insertPageType3After,
    addPageType4After as insertPageType4After,
    addSafehouseLinkAfter as insertSafehouseLinkAfter,
    addClanLinkAfter as insertClanLinkAfter,
    movePageToBottom as moveToBottom,
    movePageToTop as moveToTop,
    removePageAt,
    otherPageType1Names,
    linkedSafehouseNames,
    swapPageWithNext as swapWithNext,
    insertDescription,
    insertEmotion,
    insertFlaw,
    insertReputation,
    insertSocialSuiteDescription,
    updateAttack,
    updateCapacity,
    updateCrP,
    updateCulturalStrength,
    updateGoal,
    updateDamage,
    updateDefense,
    updateDescription,
    updateEmotion,
    updateFavor,
    updateFlaw,
    updateGeneralInfoField,
    updateReputation,
    updateSelfDoubt,
    updateSocialSkillDiscount,
    updateSocialSuiteDescription,
    updateSocialSuiteField,
    updateStat,
    updateStress
} from "./pageType1Updates"
import {
    insertAdvancedCombatSkill,
    insertAdvancedGeneralSkill,
    updateAbilities,
    updateAdvancedCombatSkill,
    updateAdvancedGeneralSkill,
    updateArmorSkillAdj,
    updateBurdens,
    updateCombatSkillDiscount,
    updateCombatSkillNotes,
    updateCombatSuiteRank,
    updateGeneralSkillNotes,
    updateGenSkillDiscount,
    updateGeneralSuiteField,
    updateNativeLanguage
} from "./pageType2Updates"
import {
    insertRelationship,
    updateCoinage,
    updateContacts,
    updateGearCell,
    updateNotes,
    updateRelationship
} from "./pageType3Updates"
import { updateNotesName, updateNotesScene } from "./pageType4Updates"

export interface Page3PersistFns {
    persistPage3Contacts: (pageID: number, value: string) => void
    persistPage3RelationshipValue: (pageID: number, value: Page3RelationshipValue) => void
    persistPage3RelationshipR: (pageID: number, value: Page3RelationshipRValue) => void
    persistPage3RelationshipP: (pageID: number, value: Page3RelationshipPValue) => void
    persistPage3RelationshipInsert: (pageID: number, row: { key: string, value: string, r: Page3Relationship['r'], p: Page3Relationship['p'] }) => void
    persistPage3RelationshipDelete: (pageID: number, value: Page3RelationshipDeleteValue) => void
    persistPage3Gear: (pageID: number, value: Page3GearValue) => void
    persistPage3Coinage: (pageID: number, value: Page3Coinage) => void
    persistPage3Notes: (pageID: number, value: string) => void
}

function findPage1(character: CharacterVersion2, pageID: number): Page1 | undefined {
    return character.pages.find((page): page is Page1 => page.type === 1 && page.pageID === pageID)
}

function dispatchCatalog(character: CharacterVersion2, pageID: number, dispatch: Dispatch) {
    const first = character.pages.find((page): page is Page1 => page.type === 1)
    if (!first || first.pageID !== pageID) { return }
    const page = findPage1(character, pageID)
    if (!page) { return }
    const { name, ancestry, class: primaryClass, subclass, level } = page.generalInfo
    dispatch(updateCatalogInfo({
        info: { id: character.id, name, ancestry, class: primaryClass, subclass, level },
        index: 1
    }))
}

export default function getV2Updates(
    character: CharacterVersion2 | null,
    setCharacter: (character: CharacterVersion2) => void,
    dispatch: Dispatch,
    persistViewField: (pageID: number, attribute: ViewPersistAttribute, value: number | string) => void,
    persistCurrentEmotions: (pageID: number, nextRows: Emotion[], blurred: { index: number, value: string } | { insert: true, value: string }) => void,
    page3Persist: Page3PersistFns,
    persistNotesScene: (pageID: number, scene: string, key?: string) => void,
    persistNotesName: (pageID: number, name: string, key?: string) => void
): { pageType1Updates: PageType1Updates, pageType2Updates: PageType2Updates, pageType3Updates: PageType3Updates, pageType4Updates: PageType4Updates, pageGutterUpdates: PageGutterUpdates } {
    function apply(next: CharacterVersion2) {
        setCharacter(next)
        return next
    }

    const pageType1Updates: PageType1Updates = {
        updateGeneralInfoField: (pageID, key, value) => {
            if (!character) { return }
            const next = apply(updateGeneralInfoField(character, pageID, key, value))
            dispatchCatalog(next, pageID, dispatch)
        },
        updateCrP: (pageID, key, value) => {
            if (!character) { return }
            apply(updateCrP(character, pageID, key, value))
        },
        updateStat: (pageID, key: keyof Stats, value) => {
            if (!character) { return }
            apply(updateStat(character, pageID, key, value))
        },
        insertEmotion: (pageID, newRow) => {
            if (!character) { return }
            const next = apply(insertEmotion(character, pageID, newRow))
            persistCurrentEmotions(pageID, findPage1(next, pageID)?.characteristicsInfo.currentEmotions ?? [], { insert: true, value: newRow.value })
        },
        updateEmotion: (pageID, index, value) => {
            if (!character) { return }
            const next = apply(updateEmotion(character, pageID, index, value))
            if (value === '') {
                persistCurrentEmotions(pageID, findPage1(next, pageID)?.characteristicsInfo.currentEmotions ?? [], { index, value: '' })
            }
        },
        updateSocialSuiteField: (pageID, suite: keyof SocialSkillSuites, field, value) => {
            if (!character) { return }
            apply(updateSocialSuiteField(character, pageID, suite, field, value))
        },
        insertSocialSuiteDescription: (pageID, suite: keyof SocialSkillSuites, newRow) => {
            if (!character) { return }
            apply(insertSocialSuiteDescription(character, pageID, suite, newRow))
        },
        updateSocialSuiteDescription: (pageID, suite: keyof SocialSkillSuites, index, next) => {
            if (!character) { return }
            apply(updateSocialSuiteDescription(character, pageID, suite, index, next))
        },
        insertReputation: (pageID, newRow) => {
            if (!character) { return }
            apply(insertReputation(character, pageID, newRow))
        },
        updateReputation: (pageID, index, next) => {
            if (!character) { return }
            apply(updateReputation(character, pageID, index, next))
        },
        updateCapacity: (pageID, value) => {
            if (!character) { return }
            apply(updateCapacity(character, pageID, value))
        },
        updateCulturalStrength: (pageID, value) => {
            if (!character) { return }
            apply(updateCulturalStrength(character, pageID, value))
        },
        updateGoal: (pageID, value) => {
            if (!character) { return }
            apply(updateGoal(character, pageID, value))
        },
        updateSocialSkillDiscount: (pageID, value) => {
            if (!character) { return }
            apply(updateSocialSkillDiscount(character, pageID, value))
        },
        insertDescription: (pageID, newRow) => {
            if (!character) { return }
            apply(insertDescription(character, pageID, newRow))
        },
        updateDescription: (pageID, index, next) => {
            if (!character) { return }
            apply(updateDescription(character, pageID, index, next))
        },
        insertFlaw: (pageID, newRow) => {
            if (!character) { return }
            apply(insertFlaw(character, pageID, newRow))
        },
        updateFlaw: (pageID, index, value) => {
            if (!character) { return }
            apply(updateFlaw(character, pageID, index, value))
        },
        updateFavor: (pageID, patch: Partial<Favor>) => {
            if (!character) { return }
            apply(updateFavor(character, pageID, patch))
        },
        updateSelfDoubt: (pageID, patch: Partial<SelfDoubt>) => {
            if (!character) { return }
            apply(updateSelfDoubt(character, pageID, patch))
        },
        updateDamage: (pageID, patch: Partial<Damage>) => {
            if (!character) { return }
            apply(updateDamage(character, pageID, patch))
        },
        updateStress: (pageID, patch: Partial<Stress>) => {
            if (!character) { return }
            apply(updateStress(character, pageID, patch))
        },
        updateDefense: (pageID, patch: Partial<Defense>) => {
            if (!character) { return }
            apply(updateDefense(character, pageID, patch))
        },
        updateAttack: (pageID, index, patch: Partial<Attack>) => {
            if (!character) { return }
            apply(updateAttack(character, pageID, index, patch))
        },
        persistViewField,
        persistCurrentEmotions
    }

    const pageType2Updates: PageType2Updates = {
        updateGeneralSuiteField: (pageID, suite, field, value) => {
            if (!character) { return }
            apply(updateGeneralSuiteField(character, pageID, suite, field, value))
        },
        updateCombatSuiteRank: (pageID, suite, value) => {
            if (!character) { return }
            apply(updateCombatSuiteRank(character, pageID, suite, value))
        },
        updateNativeLanguage: (pageID, patch) => {
            if (!character) { return }
            apply(updateNativeLanguage(character, pageID, patch))
        },
        updateArmorSkillAdj: (pageID, value) => {
            if (!character) { return }
            apply(updateArmorSkillAdj(character, pageID, value))
        },
        updateGenSkillDiscount: (pageID, value) => {
            if (!character) { return }
            apply(updateGenSkillDiscount(character, pageID, value))
        },
        updateCombatSkillDiscount: (pageID, value) => {
            if (!character) { return }
            apply(updateCombatSkillDiscount(character, pageID, value))
        },
        updateGeneralSkillNotes: (pageID, value) => {
            if (!character) { return }
            apply(updateGeneralSkillNotes(character, pageID, value))
        },
        updateCombatSkillNotes: (pageID, value) => {
            if (!character) { return }
            apply(updateCombatSkillNotes(character, pageID, value))
        },
        persistViewField,
        insertAdvancedGeneralSkill: (pageID, newRow) => {
            if (!character) { return }
            apply(insertAdvancedGeneralSkill(character, pageID, newRow))
        },
        updateAdvancedGeneralSkill: (pageID, index, next) => {
            if (!character) { return }
            apply(updateAdvancedGeneralSkill(character, pageID, index, next))
        },
        insertAdvancedCombatSkill: (pageID, newRow) => {
            if (!character) { return }
            apply(insertAdvancedCombatSkill(character, pageID, newRow))
        },
        updateAdvancedCombatSkill: (pageID, index, next) => {
            if (!character) { return }
            apply(updateAdvancedCombatSkill(character, pageID, index, next))
        },
        updateAbilities: (pageID, value) => {
            if (!character) { return }
            apply(updateAbilities(character, pageID, value))
        },
        updateBurdens: (pageID, value) => {
            if (!character) { return }
            apply(updateBurdens(character, pageID, value))
        }
    }

    const pageType3Updates: PageType3Updates = {
        updateContacts: (pageID, value) => {
            if (!character) { return }
            apply(updateContacts(character, pageID, value))
        },
        insertRelationship: (pageID, newRow) => {
            if (!character) { return }
            apply(insertRelationship(character, pageID, newRow))
        },
        updateRelationship: (pageID, index, next) => {
            if (!character) { return }
            apply(updateRelationship(character, pageID, index, next))
        },
        updateGearCell: (pageID, slot, patch) => {
            if (!character) { return }
            apply(updateGearCell(character, pageID, slot, patch))
        },
        updateCoinage: (pageID, patch) => {
            if (!character) { return }
            apply(updateCoinage(character, pageID, patch))
        },
        updateNotes: (pageID, value) => {
            if (!character) { return }
            apply(updateNotes(character, pageID, value))
        },
        persistPage3Contacts: page3Persist.persistPage3Contacts,
        persistPage3RelationshipValue: page3Persist.persistPage3RelationshipValue,
        persistPage3RelationshipR: page3Persist.persistPage3RelationshipR,
        persistPage3RelationshipP: page3Persist.persistPage3RelationshipP,
        persistPage3RelationshipInsert: page3Persist.persistPage3RelationshipInsert,
        persistPage3RelationshipDelete: page3Persist.persistPage3RelationshipDelete,
        persistPage3Gear: page3Persist.persistPage3Gear,
        persistPage3Coinage: page3Persist.persistPage3Coinage,
        persistPage3Notes: page3Persist.persistPage3Notes
    }

    const pageType4Updates: PageType4Updates = {
        updateNotesScene: (pageID, scene) => {
            if (!character) { return }
            apply(updateNotesScene(character, pageID, scene))
        },
        persistNotesScene,
        updateNotesName: (pageID, name, key) => {
            if (!character) { return }
            apply(updateNotesName(character, pageID, name, key))
        },
        persistNotesName
    }

    const pageGutterUpdates: PageGutterUpdates = {
        addPageAfter: (afterIndex) => {
            if (!character) { return }
            apply(insertPageAfter(character, afterIndex))
        },
        addPageType2After: (afterIndex) => {
            if (!character) { return }
            apply(insertPageType2After(character, afterIndex))
        },
        addPageType3After: (afterIndex) => {
            if (!character) { return }
            apply(insertPageType3After(character, afterIndex))
        },
        addPageType4After: (afterIndex) => {
            if (!character) { return }
            apply(insertPageType4After(character, afterIndex))
        },
        addSafehouseLinkAfter: (afterIndex, safehouseID, name) => {
            if (!character) { return }
            apply(insertSafehouseLinkAfter(character, afterIndex, safehouseID, name))
        },
        addClanLinkAfter: (afterIndex, clanID, name) => {
            if (!character) { return }
            apply(insertClanLinkAfter(character, afterIndex, clanID, name))
        },
        swapPageWithNext: (index) => {
            if (!character) { return }
            applyReorder(character, swapWithNext(character, index), dispatch, apply)
        },
        movePageToTop: (index) => {
            if (!character) { return }
            applyReorder(character, moveToTop(character, index), dispatch, apply)
        },
        movePageToBottom: (index) => {
            if (!character) { return }
            applyReorder(character, moveToBottom(character, index), dispatch, apply)
        },
        removePageAt: (index) => {
            if (!character) { return }
            apply(removePageAt(character, index))
        }
    }

    return { pageType1Updates, pageType2Updates, pageType3Updates, pageType4Updates, pageGutterUpdates }
}

function applyReorder(
    previous: CharacterVersion2,
    next: CharacterVersion2,
    dispatch: Dispatch,
    apply: (character: CharacterVersion2) => CharacterVersion2
) {
    const applied = apply(next)
    const wasFirst = previous.pages.find((page): page is Page1 => page.type === 1)
    const nowFirst = applied.pages.find((page): page is Page1 => page.type === 1)
    if (!nowFirst || nowFirst.pageID === wasFirst?.pageID) {
        return
    }
    const { name, ancestry, class: primaryClass, subclass, level } = nowFirst.generalInfo
    dispatch(updateCatalogInfo({
        info: {
            id: applied.id,
            name,
            ancestry,
            class: primaryClass,
            subclass,
            level,
            otherPageType1Names: otherPageType1Names(applied),
            linkedSafehouseNames: linkedSafehouseNames(applied)
        },
        index: 1
    }))
}
