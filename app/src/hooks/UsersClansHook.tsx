import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ClanHomeInfo } from '@vault/common/interfaces/clan/clan'
import { clanApiURL } from '../frontend-config'
import { isUserLoggedOn } from '../redux/slices/userSlice'
import { cacheClans } from '../redux/slices/usersCharactersSlice'

export type DeleteClanFunction = (clanID: number) => void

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
        })
    }, [pathname, loggedIn, cached, dispatch])

    function deleteClan(clanID: number) {
        const current = clans ?? cached ?? []
        const next = current.filter(clan => clan.id !== clanID)
        setClans(next)
        dispatch(cacheClans(next))
        axios.delete(clanApiURL + '/' + clanID)
    }

    async function addClan() {
        setClans(null)
        dispatch(cacheClans(null))
        window.scrollTo(0, 0)
        const { data } = await axios.post(clanApiURL)
        if (typeof data === 'number' && data > 0) {
            navigate(`/c/${data}`)
            return
        }
        setClans(cached)
        dispatch(cacheClans(cached))
    }

    return {
        clans,
        deleteClan,
        addClan
    }
}
