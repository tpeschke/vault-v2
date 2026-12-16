import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ClanHomeInfo } from '@vault/common/interfaces/clan/clan'
import { clanApiURL } from '../frontend-config'
import { isUserLoggedOn } from '../redux/slices/userSlice'
import { cacheClans } from '../redux/slices/usersCharactersSlice'

export type DeleteClanFunction = (clanID: number) => void

function failureMessage(data: unknown, fallback: string) {
    if (typeof data === 'string' && /<!DOCTYPE|<html/i.test(data)) {
        return 'Clan API is not mounted — restart the backend on this branch so /api/c is live.'
    }
    if (data && typeof data === 'object' && typeof (data as { message?: unknown }).message === 'string') {
        return (data as { message: string }).message
    }
    return fallback
}

export default function UsersClansHook(pathname?: string) {
    const [clans, setClans] = useState<ClanHomeInfo[] | null>(null)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const loggedIn = useSelector(isUserLoggedOn)
    const cached: ClanHomeInfo[] | null = useSelector((state: { usersCharacters: { usersClansCache: ClanHomeInfo[] | null } }) => state.usersCharacters.usersClansCache)

    useEffect(() => {
        if (pathname !== '/' || !loggedIn) {
            return
        }
        if (cached) {
            setClans(cached)
            return
        }
        axios.get(clanApiURL).then(({ data }) => {
            const list = Array.isArray(data) ? data : []
            setClans(list)
            dispatch(cacheClans(list))
        }).catch(() => {
            setClans([])
            dispatch(cacheClans([]))
            toast.error('Could not load Clans. Is the server running the clan routes?')
        })
    }, [pathname, loggedIn])

    function deleteClan(clanID: number) {
        const current = clans ?? cached ?? []
        const next = current.filter(clan => clan.id !== clanID)
        setClans(next)
        dispatch(cacheClans(next))
        axios.delete(clanApiURL + '/' + clanID)
    }

    async function addClan() {
        const previous = clans ?? cached ?? []
        setClans(null)
        dispatch(cacheClans(null))
        window.scrollTo(0, 0)
        try {
            const { data } = await axios.post(clanApiURL)
            const id = typeof data === 'number' ? data : Number(data)
            if (Number.isFinite(id) && id > 0) {
                navigate(`/c/${id}`)
                return
            }
            toast.error(failureMessage(data, 'Could not add a Clan'))
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                toast.error('POST /api/c returned 404 — is the API running, and did you restart Vite so it proxies /api/c?')
            } else {
                const fromBody = axios.isAxiosError(error) ? error.response?.data : undefined
                toast.error(failureMessage(fromBody, 'Could not add a Clan'))
            }
        }
        setClans(previous)
        dispatch(cacheClans(previous))
    }

    return {
        clans,
        deleteClan,
        addClan
    }
}
