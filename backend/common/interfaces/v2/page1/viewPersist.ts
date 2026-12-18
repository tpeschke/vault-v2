import { Emotion } from "./characteristicsInfo"
import { Page3Coinage, Page3GearSlot } from "../page3/page3Interfaces"
import { SkillNumber } from "../page2/page2Interfaces"

export type ViewPersistAttribute = 'unspent' | 'currentFavor' | 'diePenalty' | 'damage' | 'stress' | 'selfDoubtDieIndex' | 'damageDieIndex' | 'stressDieIndex' | 'generalSkillNotes' | 'combatSkillNotes' | 'currentEmotions' | 'page3Contacts' | 'page3RelationshipValue' | 'page3RelationshipR' | 'page3RelationshipP' | 'page3RelationshipInsert' | 'page3RelationshipDelete' | 'page3Gear' | 'page3Coinage' | 'page3Notes' | 'page4Scene' | 'page4Name'

export interface Page3RelationshipValue {
    id: number
    value: string
}

export interface Page3RelationshipRValue {
    id: number
    r: SkillNumber
}

export interface Page3RelationshipPValue {
    id: number
    p: SkillNumber
}

export interface Page3RelationshipInsertValue {
    value: string
    r: SkillNumber
    p: SkillNumber
}

export interface Page3RelationshipDeleteValue {
    id: number
}

export interface Page3GearValue {
    slot: Page3GearSlot
    item?: string
    size?: string
    staffSnake?: boolean
    meditating?: boolean
    w?: SkillNumber
}

export type ViewPersistValue = number | string | Emotion[] | Page3RelationshipValue | Page3RelationshipRValue | Page3RelationshipPValue | Page3RelationshipInsertValue | Page3RelationshipDeleteValue | Page3GearValue | Page3Coinage

export interface ViewPersistBody {
    pageID: number
    attribute: ViewPersistAttribute
    value: ViewPersistValue
    index?: number
    name?: string
    scene?: string
}
