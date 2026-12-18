export const CLAN_GIFT_CAP = 35
export const CLAN_KITH_CAP = 22
export const CLAN_KIN_CAP = 17

/** Visual zebra bands on the Clan Treasury textarea (pitch 17.38px). Character cap stays textareaCaps.clanTreasury. */
export const CLAN_TREASURY_BANDS = 17

export const CLAN_SHEET_MAX = 15

export const CLAN_SHEET_CAP_MESSAGE = 'You can only have 15 pages per clan sheet.'

export const CLAN_LIST_TEXT_MAX = 500

export const CLAN_HEADER_TEXT_MAX = 250

export const CLAN_DEFAULT_NAME = 'New Clan'

export interface ClanGiftRow {
    id: number,
    key?: string,
    gift: string,
    because: string
}

export interface ClanNameRow {
    id: number,
    key?: string,
    name: string
}

export interface ClanPage1 {
    type: 1,
    pageID: number,
    key?: string,
    name: string,
    capability: string,
    gifts: ClanGiftRow[],
    kith: ClanNameRow[],
    kin: ClanNameRow[],
    treasury: string,
    /** Notes-shaped Excalidraw scene JSON, or '' when empty. Canonical: clan-sigil.md */
    sigil: string
}

export interface ClanPage2 {
    type: 2,
    pageID: number,
    key?: string,
    scene: string,
    name: string
}

export interface ClanMissingPage {
    type: 404,
    pageID: number
}

export type ClanPage = ClanPage1 | ClanPage2 | ClanMissingPage

export interface Clan {
    id: number,
    name: string,
    ownsThisClan: boolean,
    pages: ClanPage[]
}

export interface ClanHomeInfo {
    id: number,
    name: string,
    otherPageType1Names: string[],
    linkedCharacterNames?: string[]
}

export function emptyPage1(pageID: number, key?: string): ClanPage1 {
    return {
        type: 1,
        pageID,
        key,
        name: CLAN_DEFAULT_NAME,
        capability: '',
        gifts: [],
        kith: [],
        kin: [],
        treasury: '',
        sigil: ''
    }
}

export function emptyPage2(pageID: number, key?: string): ClanPage2 {
    return {
        type: 2,
        pageID,
        key,
        scene: '',
        name: ''
    }
}

export type ClanFieldAttribute =
    | 'clanCapability'
    | 'clanGift'
    | 'clanBecause'
    | 'clanGiftInsert'
    | 'clanGiftDelete'
    | 'clanKithName'
    | 'clanKithInsert'
    | 'clanKithDelete'
    | 'clanKinName'
    | 'clanKinInsert'
    | 'clanKinDelete'
    | 'clanTreasury'
    | 'clanNotesScene'
    | 'clanNotesName'
