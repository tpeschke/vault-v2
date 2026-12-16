import { Link } from 'react-router-dom'

interface Props {
    clanID: number,
    name: string
}

export default function ClanLinkPlaceholder({ clanID, name }: Props) {
    const shown = name.trim() ? name : 'New Clan'
    return (
        <div className="clan-link-placeholder card">
            <Link to={`/c/${clanID}`} target="_blank">
                <i className="fa-solid fa-flag-swallowtail" aria-hidden="true"></i>
                <h1>{shown}</h1>
            </Link>
        </div>
    )
}
