import {
    CLAN_DEFAULT_NAME,
    Clan,
    ClanPage,
    ClanPage1,
    ClanPage2,
    emptyPage1,
    emptyPage2
} from '@vault/common/interfaces/clan/clan'
import { checkForContentTypeBeforeSending } from '../../controllers/common/sendingFunctions'
import query from '../../db/database'
import { Response, Request } from '../../interfaces/apiInterfaces'

export interface ClanRequest extends Request {
    params: {
        clanID: string
    }
}

function storedName(value: unknown): string {
    return typeof value === 'string' && value.trim() ? value : CLAN_DEFAULT_NAME
}

async function assemblePage1(pageID: number): Promise<ClanPage1> {
    const headerRows = await query(
        `select name, capability, treasury, sigil from clanPage1 where pageID = $1`,
        pageID
    )
    const header = headerRows[0]
    if (!header) {
        return emptyPage1(pageID)
    }
    const giftRows = await query(
        `select id, gift, because from clanPage1Gifts where pageID = $1 order by index`,
        pageID
    )
    const kithRows = await query(
        `select id, name from clanPage1Kith where pageID = $1 order by index`,
        pageID
    )
    const kinRows = await query(
        `select id, name from clanPage1Kin where pageID = $1 order by index`,
        pageID
    )
    return {
        type: 1,
        pageID,
        name: typeof header.name === 'string' ? header.name : CLAN_DEFAULT_NAME,
        capability: typeof header.capability === 'string' ? header.capability : '',
        treasury: typeof header.treasury === 'string' ? header.treasury : '',
        sigil: typeof header.sigil === 'string' ? header.sigil : '',
        gifts: giftRows.map((row: { id: number | string, gift?: unknown, because?: unknown }) => ({
            id: Number(row.id),
            gift: typeof row.gift === 'string' ? row.gift : '',
            because: typeof row.because === 'string' ? row.because : ''
        })),
        kith: kithRows.map((row: { id: number | string, name?: unknown }) => ({
            id: Number(row.id),
            name: typeof row.name === 'string' ? row.name : ''
        })),
        kin: kinRows.map((row: { id: number | string, name?: unknown }) => ({
            id: Number(row.id),
            name: typeof row.name === 'string' ? row.name : ''
        }))
    }
}

async function assemblePage2(pageID: number): Promise<ClanPage2> {
    const rows = await query(`select scene, name from clanPage2 where pageID = $1`, pageID)
    const row = rows[0]
    if (!row) {
        return emptyPage2(pageID)
    }
    return {
        type: 2,
        pageID,
        scene: typeof row.scene === 'string' ? row.scene : '',
        name: typeof row.name === 'string' ? row.name : ''
    }
}

export async function assembleClan(clanID: number, userID: number | undefined): Promise<Clan | { message: string }> {
    const pageRows = await query(
        `select id, pageTypeID as pagetypeid from clanPages where clanID = $1 order by index`,
        clanID
    )
    if (pageRows.length === 0) {
        return { message: 'No Pages' }
    }

    const ownerRows = await query(`select userID as userid from clans where id = $1`, clanID)
    const pages: ClanPage[] = []
    for (const row of pageRows) {
        const pageID = Number(row.id)
        if (Number(row.pagetypeid) === 1) {
            pages.push(await assemblePage1(pageID))
        } else if (Number(row.pagetypeid) === 2) {
            pages.push(await assemblePage2(pageID))
        } else {
            pages.push({ type: 404, pageID })
        }
    }
    const first = pages.find((page): page is ClanPage1 => page.type === 1)
    return {
        id: clanID,
        name: storedName(first?.name),
        ownsThisClan: !!userID && Number(ownerRows[0]?.userid) === userID,
        pages
    }
}

export async function viewClan(request: ClanRequest, response: Response) {
    const clanID = +request.params.clanID
    if (isNaN(clanID)) {
        checkForContentTypeBeforeSending(response, { message: 'Bad ID' })
        return
    }
    const body = await assembleClan(clanID, request.user?.id)
    checkForContentTypeBeforeSending(response, body)
}
