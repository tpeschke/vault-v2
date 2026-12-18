import { textareaCaps, trimTextarea } from '@vault/common/textareaLimits'
import query from './database'

export default async function ensureSchema() {
    await query(`create table if not exists v2currentEmotions (
        id serial primary key,
        pageID integer,
        value varchar(500),
        rank integer
    )`)
    if (!await tableExists('v2currentemotions')) {
        throw new Error('ensureSchema: v2currentEmotions missing')
    }

    if (await columnExists('v2basiccharacteristics', 'currentemotions')) {
        await query(`insert into v2currentEmotions (pageID, value, rank)
            select pageID, currentEmotions, 0 from v2BasicCharacteristics
            where currentEmotions is not null and currentEmotions <> ''
            and not exists (
                select 1 from v2currentEmotions e
                where e.pageID = v2BasicCharacteristics.pageID and e.rank = 0
            )`)
        await query(`alter table v2BasicCharacteristics drop column if exists currentEmotions`)
    }
    if (await columnExists('v2basiccharacteristics', 'currentemotions')) {
        throw new Error('ensureSchema: currentEmotions still on v2BasicCharacteristics')
    }

    await renameTable('v2convictions', 'v2descriptions')

    await renameTable('v2empathizedescriptions', 'v2influencedescriptions')
    await renameTable('v2lecturedescriptions', 'v2informdescriptions')
    await renameTable('v2temptdescriptions', 'v2inspiredescriptions')

    await query(`alter table v2Favor add column if not exists divineRelationship varchar(500) default ''`)
    if (!await columnExists('v2favor', 'divinerelationship')) {
        throw new Error('ensureSchema: v2Favor.divineRelationship missing')
    }

    await query(`alter table v2descriptions add column if not exists label varchar(500) default ''`)
    await query(`alter table v2descriptions add column if not exists attackEmotion varchar(25) default ''`)
    await query(`alter table v2descriptions add column if not exists defenseEmotion varchar(25) default ''`)
    if (await columnExists('v2descriptions', 'value')) {
        await query(`update v2descriptions set label = value
            where (label is null or label = '') and value is not null and value <> ''`)
        await query(`alter table v2descriptions drop column if exists value`)
    }
    if (await columnExists('v2descriptions', 'value')) {
        throw new Error('ensureSchema: value still on v2descriptions')
    }
    if (!await columnExists('v2descriptions', 'label')) {
        throw new Error('ensureSchema: v2descriptions.label missing')
    }
    if (!await columnExists('v2descriptions', 'attackemotion')) {
        throw new Error('ensureSchema: v2descriptions.attackEmotion missing')
    }
    if (!await columnExists('v2descriptions', 'defenseemotion')) {
        throw new Error('ensureSchema: v2descriptions.defenseEmotion missing')
    }

    await query(`alter table v2BasicCharacteristics add column if not exists pageID integer`)
    if (await columnExists('v2basiccharacteristics', 'characterid')) {
        await query(`update v2BasicCharacteristics set pageID = characterid
            where pageID is null and characterid is not null`)
    }
    await query(`delete from v2BasicCharacteristics a using v2BasicCharacteristics b
        where a.pageID is not null and a.pageID = b.pageID and a.id < b.id`)
    await query(`create unique index if not exists v2basiccharacteristics_pageid_uidx
        on v2BasicCharacteristics (pageID)`)
    await query(`insert into v2BasicCharacteristics (pageID)
        select p.id from v2CharacterPages p
        where p.pageTypeID = 1
        and not exists (
            select 1 from v2BasicCharacteristics b where b.pageID = p.id
        )`)
    if (!await columnExists('v2basiccharacteristics', 'pageid')) {
        throw new Error('ensureSchema: v2BasicCharacteristics.pageID missing')
    }

    await dropCharacterIdOnlyUniquesOnPages()

    await createPageType2Tables()
    await createPageType3Tables()
    await createPageType4Tables()
    await createSafehouseTables()
    await createPageType5Tables()
    await ensureClanTables()
    await createPageType6Tables()
}

async function createPageType2Tables() {
    await query(`create table if not exists v2Page2Basics (
        id serial primary key,
        pageID integer unique,
        nativeLanguageName varchar(250) default '',
        nativeLanguageStat integer,
        nativeLanguageRank integer,
        armorSkillAdj integer default 0,
        genSkillDiscount integer default 0,
        combatSkillDiscount integer default 0,
        generalSkillNotes text default '',
        combatSkillNotes text default '',
        abilities text default '',
        burdens text default ''
    )`)
    await query(`alter table v2Page2Basics add column if not exists generalSkillNotes text default ''`)
    await query(`alter table v2Page2Basics add column if not exists combatSkillNotes text default ''`)
    await query(`create unique index if not exists v2page2basics_pageid_uidx
        on v2Page2Basics (pageID)`)
    await query(`create table if not exists v2GeneralSkillSuites (
        id serial primary key,
        pageID integer,
        suiteID integer,
        stat integer,
        rank integer
    )`)
    await query(`create table if not exists v2AdvancedGeneralSkills (
        id serial primary key,
        pageID integer,
        name varchar(250) default '',
        stat integer,
        rank integer,
        index integer
    )`)
    await query(`create table if not exists v2CombatSkillSuites (
        id serial primary key,
        pageID integer,
        suiteID integer,
        rank integer
    )`)
    await query(`create table if not exists v2AdvancedCombatSkills (
        id serial primary key,
        pageID integer,
        name varchar(250) default '',
        rank integer,
        index integer
    )`)

    for (const table of [
        'v2page2basics',
        'v2generalskillsuites',
        'v2advancedgeneralskills',
        'v2combatskillsuites',
        'v2advancedcombatskills'
    ]) {
        if (!await tableExists(table)) {
            throw new Error(`ensureSchema: ${table} missing`)
        }
    }
}

async function createPageType3Tables() {
    await query(`create table if not exists v2Page3Basics (
        id serial primary key,
        pageID integer unique,
        contacts text default '',
        notes text default '',
        copper integer default 0,
        copperSize varchar(50) default '',
        silver integer default 0,
        silverSize varchar(50) default '',
        gold integer default 0,
        goldSize varchar(50) default '',
        platinum integer default 0,
        platinumSize varchar(50) default ''
    )`)
    await query(`create unique index if not exists v2page3basics_pageid_uidx
        on v2Page3Basics (pageID)`)
    await query(`alter table v2Page3Basics add column if not exists contacts text default ''`)
    if (await tableExists('v2page3contacts')) {
        await query(`insert into v2Page3Basics (pageID)
            select distinct pageID from v2page3contacts c
            where not exists (
                select 1 from v2Page3Basics b where b.pageID = c.pageID
            )`)
        await query(`update v2Page3Basics b
            set contacts = joined.text
            from (
                select pageID,
                    coalesce(string_agg(value, E'\\n' order by index, id) filter (where value is not null and value <> ''), '') as text
                from v2page3contacts
                group by pageID
            ) joined
            where b.pageID = joined.pageID
              and (b.contacts is null or b.contacts = '')`)
        await query(`drop table v2page3contacts`)
    }
    await query(`create table if not exists v2Page3Relationships (
        id serial primary key,
        pageID integer,
        value varchar(500),
        r integer,
        p integer,
        index integer
    )`)
    await query(`create table if not exists v2Page3Gear (
        id serial primary key,
        pageID integer,
        slot varchar(50),
        item varchar(500) default '',
        size varchar(50) default '',
        staffSnake boolean default false,
        meditating boolean default false,
        w integer,
        unique (pageID, slot)
    )`)

    for (const table of [
        'v2page3basics',
        'v2page3relationships',
        'v2page3gear'
    ]) {
        if (!await tableExists(table)) {
            throw new Error(`ensureSchema: ${table} missing`)
        }
    }
    if (!await columnExists('v2page3basics', 'contacts')) {
        throw new Error('ensureSchema: v2page3basics.contacts missing')
    }

    await query(`update v2Page3Gear set size = 'S' where slot in ('qm1','qm2','qm3','qm4','qm5','qm6','qm7','qm8','qm9','qm10','qm11','qm12','qm13','qm14','qm15') and size is distinct from 'S'`)

    await trimTextareaColumn('v2attacks', 'notes', textareaCaps.attackNotes)
    await trimTextareaColumn('v2defenses', 'notes', textareaCaps.defenseNotes)
    await trimTextareaColumn('v2favor', 'divinerelationship', textareaCaps.divineRelationship)
    await trimTextareaColumn('v2page2basics', 'generalskillnotes', textareaCaps.generalSkillNotes)
    await trimTextareaColumn('v2page2basics', 'combatskillnotes', textareaCaps.combatSkillNotes)
    await trimTextareaColumn('v2page2basics', 'abilities', textareaCaps.abilities)
    await trimTextareaColumn('v2page2basics', 'burdens', textareaCaps.burdens)
    await trimTextareaColumn('v2page3basics', 'contacts', textareaCaps.page3Contacts)
    await trimTextareaColumn('v2page3basics', 'notes', textareaCaps.page3Notes)
}

async function trimTextareaColumn(tableName: string, columnName: string, cap: number) {
    if (!await columnExists(tableName, columnName)) {
        return
    }
    const rows = await query(
        `select id, ${columnName} as value from ${tableName} where char_length(${columnName}) > $1`,
        cap
    )
    for (const row of rows) {
        const current = String(row.value ?? '')
        const next = trimTextarea(current, cap)
        if (next === current) {
            continue
        }
        await query(`update ${tableName} set ${columnName} = $1 where id = $2`, [next, row.id])
    }
}

async function createPageType4Tables() {
    await query(`create table if not exists v2Page4Notes (
        id serial primary key,
        pageID integer unique,
        scene text default '',
        name varchar(500) default ''
    )`)
    if (!await tableExists('v2page4notes')) {
        throw new Error('ensureSchema: v2page4notes missing')
    }
    await query(`alter table v2Page4Notes add column if not exists name varchar(500) default ''`)
    if (!await columnExists('v2page4notes', 'name')) {
        throw new Error('ensureSchema: v2Page4Notes.name missing')
    }
}

async function createPageType5Tables() {
    await query(`create table if not exists v2Page5SafehouseLink (
        id serial primary key,
        pageID integer unique,
        safehouseID integer not null references safehouses (id) on delete cascade
    )`)
    if (!await tableExists('v2page5safehouselink')) {
        throw new Error('ensureSchema: v2Page5SafehouseLink missing')
    }
}

async function createPageType6Tables() {
    await query(`create table if not exists v2Page6ClanLink (
        id serial primary key,
        pageID integer unique,
        clanID integer not null references clans (id) on delete cascade
    )`)
    if (!await tableExists('v2page6clanlink')) {
        throw new Error('ensureSchema: v2Page6ClanLink missing')
    }
}

/** Idempotent clan DDL. Safe to call from handlers if boot schema was skipped. */
export async function ensureClanTables() {
    await query(`create table if not exists clans (
        id serial primary key,
        userID integer not null
    )`)
    await query(`create table if not exists clanPages (
        id serial primary key,
        clanID integer not null,
        index integer not null,
        pageTypeID integer not null
    )`)
    await query(`create table if not exists clanPage1 (
        pageID integer primary key,
        name varchar(250) not null default 'New Clan',
        capability varchar(250) not null default '',
        treasury text not null default '',
        sigil text not null default ''
    )`)
    await query(`alter table clanPage1 add column if not exists sigil text not null default ''`)
    await query(`create table if not exists clanPage1Gifts (
        id serial primary key,
        pageID integer not null,
        gift varchar(500) not null default '',
        because varchar(500) not null default '',
        index integer not null
    )`)
    await query(`create table if not exists clanPage1Kith (
        id serial primary key,
        pageID integer not null,
        name varchar(500) not null default '',
        index integer not null
    )`)
    await query(`create table if not exists clanPage1Kin (
        id serial primary key,
        pageID integer not null,
        name varchar(500) not null default '',
        index integer not null
    )`)
    await query(`create table if not exists clanPage2 (
        pageID integer primary key,
        scene text not null default '',
        name varchar(500) not null default ''
    )`)
    await query(`alter table clanPage2 add column if not exists name varchar(500) not null default ''`)
    if (!await tableExists('clans')) {
        throw new Error('ensureSchema: clans missing')
    }
    if (!await tableExists('clanpages')) {
        throw new Error('ensureSchema: clanPages missing')
    }
    if (!await tableExists('clanpage1')) {
        throw new Error('ensureSchema: clanPage1 missing')
    }
    if (!await tableExists('clanpage1gifts')) {
        throw new Error('ensureSchema: clanPage1Gifts missing')
    }
    if (!await tableExists('clanpage1kith')) {
        throw new Error('ensureSchema: clanPage1Kith missing')
    }
    if (!await tableExists('clanpage1kin')) {
        throw new Error('ensureSchema: clanPage1Kin missing')
    }
    if (!await tableExists('clanpage2')) {
        throw new Error('ensureSchema: clanPage2 missing')
    }
    if (!await columnExists('clanpage2', 'name')) {
        throw new Error('ensureSchema: clanPage2.name missing')
    }
}

async function createSafehouseTables() {
    await query(`create table if not exists safehouses (
        id serial primary key,
        userID integer not null
    )`)
    await query(`create table if not exists safehousePages (
        id serial primary key,
        safehouseID integer not null,
        index integer not null,
        pageTypeID integer not null
    )`)
    await query(`create table if not exists safehousePage1 (
        pageID integer primary key,
        name varchar(250) not null default 'New Safehouse',
        location varchar(250) not null default '',
        cRankLimit integer,
        wealth integer,
        spaceLimit integer,
        wear integer
    )`)
    await query(`create table if not exists safehousePage1Functions (
        id serial primary key,
        pageID integer not null,
        section varchar(20) not null,
        name varchar(500) not null default '',
        rank integer,
        r boolean not null default false,
        space integer,
        notes varchar(500) not null default '',
        index integer not null
    )`)
    await query(`create table if not exists safehousePage2 (
        pageID integer primary key,
        npcs text not null default '',
        resources text not null default ''
    )`)
    await query(`alter table safehousePage2 add column if not exists healingSource text not null default ''`)
    await query(`create table if not exists safehousePage2Income (
        id serial primary key,
        pageID integer not null,
        source varchar(500) not null default '',
        amount varchar(500) not null default '',
        lastAccounting varchar(500) not null default '',
        index integer not null
    )`)
    await query(`create table if not exists safehousePage2Healing (
        id serial primary key,
        pageID integer not null,
        value varchar(500) not null default '',
        index integer not null,
        chartColumn integer
    )`)
    await query(`alter table safehousePage2Healing add column if not exists chartColumn integer`)
    await query(`create table if not exists safehousePage3 (
        pageID integer primary key,
        itemTreasury text not null default '',
        resources text not null default ''
    )`)
    await query(`create table if not exists safehousePage3Healing (
        id serial primary key,
        pageID integer not null,
        value varchar(500) not null default '',
        index integer not null,
        chartColumn integer
    )`)
    await query(`create table if not exists safehousePage3Resources (
        id serial primary key,
        pageID integer not null,
        value varchar(500) not null default '',
        index integer not null
    )`)
    await query(`create table if not exists safehousePage4 (
        pageID integer primary key,
        scene text not null default '',
        name varchar(500) not null default ''
    )`)
    await query(`alter table safehousePage4 add column if not exists name varchar(500) not null default ''`)
    const page3WithText = await query(
        `select pageID, resources from safehousePage3
        where resources is not null and resources <> ''`
    )
    for (const row of page3WithText) {
        const pageID = Number(row.pageid)
        if (!(pageID > 0) || typeof row.resources !== 'string' || row.resources === '') {
            continue
        }
        const existing = await query(
            `select id from safehousePage3Resources where pageID = $1 limit 1`,
            pageID
        )
        if (existing.length > 0) {
            continue
        }
        await query(
            `insert into safehousePage3Resources (pageID, value, index) values ($1, $2, 0)`,
            [pageID, row.resources]
        )
    }
    if (!await tableExists('safehousepages')) {
        throw new Error('ensureSchema: safehousePages missing')
    }
    if (!await tableExists('safehousepage1functions')) {
        throw new Error('ensureSchema: safehousePage1Functions missing')
    }
    if (!await tableExists('safehousepage2')) {
        throw new Error('ensureSchema: safehousePage2 missing')
    }
    if (!await columnExists('safehousepage2', 'healingsource')) {
        throw new Error('ensureSchema: safehousePage2.healingSource missing')
    }
    if (!await tableExists('safehousepage2income')) {
        throw new Error('ensureSchema: safehousePage2Income missing')
    }
    if (!await tableExists('safehousepage2healing')) {
        throw new Error('ensureSchema: safehousePage2Healing missing')
    }
    if (!await columnExists('safehousepage2healing', 'chartcolumn')) {
        throw new Error('ensureSchema: safehousePage2Healing.chartColumn missing')
    }
    if (!await tableExists('safehousepage3')) {
        throw new Error('ensureSchema: safehousePage3 missing')
    }
    if (!await tableExists('safehousepage3healing')) {
        throw new Error('ensureSchema: safehousePage3Healing missing')
    }
    if (!await columnExists('safehousepage3healing', 'chartcolumn')) {
        throw new Error('ensureSchema: safehousePage3Healing.chartColumn missing')
    }
    if (!await tableExists('safehousepage3resources')) {
        throw new Error('ensureSchema: safehousePage3Resources missing')
    }
    if (!await tableExists('safehousepage4')) {
        throw new Error('ensureSchema: safehousePage4 missing')
    }
    if (!await columnExists('safehousepage4', 'name')) {
        throw new Error('ensureSchema: safehousePage4.name missing')
    }
}

async function tableExists(tableName: string) {
    const rows = await query(
        `select 1 from information_schema.tables where table_schema = 'public' and table_name = $1`,
        tableName
    )
    return rows.length > 0
}

async function columnExists(tableName: string, columnName: string) {
    const rows = await query(
        `select 1 from information_schema.columns where table_schema = 'public' and table_name = $1 and column_name = $2`,
        [tableName, columnName]
    )
    return rows.length > 0
}

async function renameTable(fromName: string, toName: string) {
    const hasFrom = await tableExists(fromName)
    const hasTo = await tableExists(toName)

    if (hasFrom && hasTo) {
        await query(`drop table ${toName}`)
        await query(`alter table ${fromName} rename to ${toName}`)
    } else if (hasFrom) {
        await query(`alter table ${fromName} rename to ${toName}`)
    }

    if (await tableExists(fromName)) {
        throw new Error(`ensureSchema: ${fromName} still exists after rename to ${toName}`)
    }
}

function quoteIdent(name: string) {
    return `"${String(name).replace(/"/g, '""')}"`
}

async function characterIdOnlyUniqueConstraints() {
    return query(`
        select c.conname as name
        from pg_constraint c
        join pg_class t on t.oid = c.conrelid
        join pg_namespace n on n.oid = t.relnamespace
        join pg_attribute a on a.attrelid = t.oid and a.attnum = c.conkey[1]
        where n.nspname = 'public'
          and t.relname = 'v2characterpages'
          and c.contype = 'u'
          and array_length(c.conkey, 1) = 1
          and a.attname = 'characterid'
    `)
}

async function characterIdOnlyUniqueIndexes() {
    return query(`
        select i.relname as name
        from pg_index x
        join pg_class i on i.oid = x.indexrelid
        join pg_class t on t.oid = x.indrelid
        join pg_namespace n on n.oid = t.relnamespace
        join pg_attribute a on a.attrelid = t.oid and a.attnum = (x.indkey::smallint[])[1]
        where n.nspname = 'public'
          and t.relname = 'v2characterpages'
          and x.indisunique
          and not x.indisprimary
          and x.indnkeyatts = 1
          and a.attname = 'characterid'
    `)
}

async function dropCharacterIdOnlyUniquesOnPages() {
    const constraints = await characterIdOnlyUniqueConstraints()
    for (const { name } of constraints) {
        await query(`alter table v2CharacterPages drop constraint if exists ${quoteIdent(name)}`)
    }
    const indexes = await characterIdOnlyUniqueIndexes()
    for (const { name } of indexes) {
        await query(`drop index if exists ${quoteIdent(name)}`)
    }
    if ((await characterIdOnlyUniqueConstraints()).length || (await characterIdOnlyUniqueIndexes()).length) {
        throw new Error('ensureSchema: v2CharacterPages still has a unique on characterid')
    }
}
