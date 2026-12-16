// @ts-ignore
import { Pool } from 'pg'
import { databaseCredentials } from '../server-config'

import { Error } from '../interfaces/apiInterfaces'

const pool = new Pool(databaseCredentials)

type Params = string | number | boolean | null | undefined | (string | number | boolean | undefined)[]

export default async function query(text: string, params?: Params[] | Params): Promise<any[]> {
    let result = []
    if (Array.isArray(params)) {
        result = await pool.query(text, params).catch(logError(text, params))
    } else if (!params) {
        result = await pool.query(text).catch(logError(text, params))
    } else {
        result = await pool.query(text, [params]).catch(logError(text, params))
    }
    return result?.rows ? result.rows : []
}

/** Like `query`, but rethrows after logging so callers can surface the Postgres message. */
export async function queryStrict(text: string, params?: Params[] | Params): Promise<any[]> {
    try {
        if (Array.isArray(params)) {
            return (await pool.query(text, params)).rows
        }
        if (!params) {
            return (await pool.query(text)).rows
        }
        return (await pool.query(text, [params])).rows
    } catch (error) {
        console.log(text, '\n', params, '\n', error)
        throw error
    }
}

function logError(text: string, params?: Params[] | Params) {
    return (error: Error) => {
        console.log(text, '\n', params, '\n', error)
    }
}