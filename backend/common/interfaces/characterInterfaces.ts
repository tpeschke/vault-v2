import { PageOneInfo } from "./v1/pageOne/pageOneInterfaces"
import { GeneralNotesInfo } from "./v1/pageThree/generalNotesInterfaces"
import { PageTwoInfo } from "./v1/pageTwo/pageTwoInterfaces"
import { PageV2 } from "./v2/pageTypes"

export interface CharacterBase {
    version: 1 | 1.5 | 2
}

export interface CharacterVersion1 extends CharacterBase {
    version: 1,
    isBlank?: boolean,
    id: number,
    userInfo: CharacterUserInfo,
    pageOneInfo: PageOneInfo,
    pageTwoInfo: PageTwoInfo,
    generalNotes: GeneralNotesInfo
}

export interface CharacterUserInfo {
    userID: number,
    ownsThisCharacter: boolean
}

export interface CharacterHomeInfo {
    id: number,
    name: string,
    level: number,
    ancestry: string,
    class: string,
    subclass: string,
    otherPageType1Names?: string[]
    linkedSafehouseNames?: string[]
    linkedClanName?: string | null
}

export interface CharacterVersion2 extends CharacterBase {
    version: 2,
    id: number,
    name: string,
    userInfo: CharacterUserInfo,
    pages: PageV2[]
}