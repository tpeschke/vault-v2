import { Characteristics } from "./page1/characteristicsInfo"
import { CombatInfo } from "./page1/combatInfo"
import { Favor } from "./page1/favor"
import { GeneralInfo } from "./page1/generalInfoInterfaces"
import { Movement } from "./page1/movement"
import { Stats } from "./page1/statsInterface"
import { Vitals } from "./page1/vitals"
import {
    AdvancedCombatSkill,
    AdvancedGeneralSkill,
    CombatSkillSuites,
    GeneralSkillSuites,
    NativeLanguage
} from "./page2/page2Interfaces"
import {
    Page3Coinage,
    Page3Gear,
    Page3Relationship
} from "./page3/page3Interfaces"

export type PageV2 = {
    type: number
} & (Page404Error | Page1 | Page2 | Page3 | Page4 | Page5 | Page6)

export interface Page404Error {
    type: 404
}

export interface Page1 {
    type: 1,
    pageID: number,
    generalInfo: GeneralInfo,
    stats: Stats,
    characteristicsInfo: Characteristics
    movement: Movement,
    vitalsInfo: Vitals,
    favor: Favor,
    combatInfo: CombatInfo
}

export interface Page2 {
    type: 2
    pageID: number
    generalSuites: GeneralSkillSuites
    nativeLanguage: NativeLanguage
    armorSkillAdj: number
    genSkillDiscount: number
    combatSkillDiscount: number
    generalSkillNotes: string
    combatSkillNotes: string
    advancedGeneralSkills: AdvancedGeneralSkill[]
    combatSuites: CombatSkillSuites
    advancedCombatSkills: AdvancedCombatSkill[]
    abilities: string
    burdens: string
}

export interface Page3 {
    type: 3
    pageID: number
    contacts: string
    relationships: Page3Relationship[]
    gear: Page3Gear
    coinage: Page3Coinage
    notes: string
}

export interface Page4 {
    type: 4
    pageID: number
    scene: string
    name: string
    key?: string
}

export interface Page5 {
    type: 5
    pageID: number
    safehouseID: number
    name: string
}

export interface Page6 {
    type: 6
    pageID: number
    clanID: number
    name: string
}