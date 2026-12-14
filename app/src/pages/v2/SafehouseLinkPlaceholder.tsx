import { Link } from "react-router-dom"

interface Props {
    safehouseID: number,
    name: string
}

export default function SafehouseLinkPlaceholder({ safehouseID, name }: Props) {
    const shown = name.trim() ? name : 'New Safehouse'
    return (
        <div className="safehouse-link-placeholder card">
            <Link to={`/s/${safehouseID}`} target="_blank">
                <i className="fa-solid fa-house-heart" aria-hidden="true"></i>
                <h1>{shown}</h1>
            </Link>
        </div>
    )
}
