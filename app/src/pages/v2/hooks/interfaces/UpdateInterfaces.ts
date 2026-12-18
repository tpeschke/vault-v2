import { Attack, Defense } from "@vault/common/interfaces/v2/page1/combatInfo"
import { CharacteristicPair, Description, Emotion, Flaw, SocialSkillSuites } from "@vault/common/interfaces/v2/page1/characteristicsInfo"
import { Favor } from "@vault/common/interfaces/v2/page1/favor"
import { Stats } from "@vault/common/interfaces/v2/page1/statsInterface"
import { Page3GearValue, Page3RelationshipDeleteValue, Page3RelationshipPValue, Page3RelationshipRValue, Page3RelationshipValue, ViewPersistAttribute } from "@vault/common/interfaces/v2/page1/viewPersist"
import { Damage, SelfDoubt, Stress } from "@vault/common/interfaces/v2/page1/vitals"
import {
    AdvancedCombatSkill,
    AdvancedGeneralSkill,
    CombatSuiteKey,
    GeneralSuiteKey,
    NativeLanguage,
    SkillNumber
} from "@vault/common/interfaces/v2/page2/page2Interfaces"
import { SkillPair } from "@vault/common/interfaces/v2/pairInterfaces"
import {
    Page3Coinage,
    Page3GearCell,
    Page3GearSlot,
    Page3Relationship
} from "@vault/common/interfaces/v2/page3/page3Interfaces"

export interface PageType1Updates {
    updateGeneralInfoField: (pageID: number, key: 'name' | 'ancestry' | 'class' | 'subclass' | 'level', value: string | number) => void
    updateCrP: (pageID: number, key: 'unspent' | 'spent', value: number) => void
    updateStat: (pageID: number, key: keyof Stats, value: number) => void
    insertEmotion: (pageID: number, newRow: { key: string, value: string }) => void
    updateEmotion: (pageID: number, index: number, value: string) => void
    updateSocialSuiteField: (pageID: number, suite: keyof SocialSkillSuites, field: 'stat' | 'rank', value: number) => void
    insertSocialSuiteDescription: (pageID: number, suite: keyof SocialSkillSuites, newRow: { key: string, value: string, rank: SkillPair['rank'] }) => void
    updateSocialSuiteDescription: (pageID: number, suite: keyof SocialSkillSuites, index: number, next: SkillPair) => void
    insertReputation: (pageID: number, newRow: { key: string, value: string, rank: string }) => void
    updateReputation: (pageID: number, index: number, next: CharacteristicPair) => void
    updateCapacity: (pageID: number, value: number) => void
    updateCulturalStrength: (pageID: number, value: string) => void
    updateGoal: (pageID: number, value: string) => void
    updateSocialSkillDiscount: (pageID: number, value: number) => void
    insertDescription: (pageID: number, newRow: { key: string, label: string, attackEmotion: string, defenseEmotion: string, rank: Description['rank'] }) => void
    updateDescription: (pageID: number, index: number, next: Description) => void
    insertFlaw: (pageID: number, newRow: { key: string, flaw: string }) => void
    updateFlaw: (pageID: number, index: number, value: string) => void
    updateFavor: (pageID: number, patch: Partial<Favor>) => void
    updateSelfDoubt: (pageID: number, patch: Partial<SelfDoubt>) => void
    updateDamage: (pageID: number, patch: Partial<Damage>) => void
    updateStress: (pageID: number, patch: Partial<Stress>) => void
    updateDefense: (pageID: number, patch: Partial<Defense>) => void
    updateAttack: (pageID: number, index: number, patch: Partial<Attack>) => void
    persistViewField: (pageID: number, attribute: ViewPersistAttribute, value: number | string) => void
    persistCurrentEmotions: (pageID: number, nextRows: Emotion[], blurred: { index: number, value: string } | { insert: true, value: string }) => void
}

export interface PageType2Updates {
    updateGeneralSuiteField: (pageID: number, suite: GeneralSuiteKey, field: 'stat' | 'rank', value: SkillNumber) => void
    updateCombatSuiteRank: (pageID: number, suite: CombatSuiteKey, value: SkillNumber) => void
    updateNativeLanguage: (pageID: number, patch: Partial<NativeLanguage>) => void
    updateArmorSkillAdj: (pageID: number, value: number) => void
    updateGenSkillDiscount: (pageID: number, value: number) => void
    updateCombatSkillDiscount: (pageID: number, value: number) => void
    updateGeneralSkillNotes: (pageID: number, value: string) => void
    updateCombatSkillNotes: (pageID: number, value: string) => void
    persistViewField: (pageID: number, attribute: ViewPersistAttribute, value: number | string) => void
    insertAdvancedGeneralSkill: (pageID: number, newRow: { key: string, name: string, stat: SkillNumber, rank: SkillNumber }) => void
    updateAdvancedGeneralSkill: (pageID: number, index: number, next: AdvancedGeneralSkill) => void
    insertAdvancedCombatSkill: (pageID: number, newRow: { key: string, name: string, rank: SkillNumber }) => void
    updateAdvancedCombatSkill: (pageID: number, index: number, next: AdvancedCombatSkill) => void
    updateAbilities: (pageID: number, value: string) => void
    updateBurdens: (pageID: number, value: string) => void
}

export interface PageType3Updates {
    updateContacts: (pageID: number, value: string) => void
    insertRelationship: (pageID: number, newRow: { key: string, value: string, r: Page3Relationship['r'], p: Page3Relationship['p'] }) => void
    updateRelationship: (pageID: number, index: number, next: Page3Relationship) => void
    updateGearCell: (pageID: number, slot: Page3GearSlot, patch: Partial<Omit<Page3GearCell, 'slot'>>) => void
    updateCoinage: (pageID: number, patch: Partial<Page3Coinage>) => void
    updateNotes: (pageID: number, value: string) => void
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

export interface PageType4Updates {
    updateNotesScene: (pageID: number, scene: string) => void
    persistNotesScene: (pageID: number, scene: string, key?: string) => void
    updateNotesName: (pageID: number, name: string, key?: string) => void
    persistNotesName: (pageID: number, name: string, key?: string) => void
}

export interface PageGutterUpdates {
    addPageAfter: (afterIndex: number) => void
    addPageType2After: (afterIndex: number) => void
    addPageType3After: (afterIndex: number) => void
    addPageType4After: (afterIndex: number) => void
    addSafehouseLinkAfter: (afterIndex: number, safehouseID: number, name: string) => void
    addClanLinkAfter: (afterIndex: number, clanID: number, name: string) => void
    swapPageWithNext: (index: number) => void
    movePageToTop: (index: number) => void
    movePageToBottom: (index: number) => void
    removePageAt: (index: number) => void
}

export interface V2UpdateFunctions {
    saveCharacterToBackend: () => Promise<boolean>
    revertCharacter: () => void
    pageType1Updates: PageType1Updates
    pageType2Updates: PageType2Updates
    pageType3Updates: PageType3Updates
    pageType4Updates: PageType4Updates
    pageGutterUpdates: PageGutterUpdates
}
