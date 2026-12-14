interface Props {
    name: string
}

export default function SafehouseLinkPlaceholder({ name }: Props) {
    const shown = name.trim() ? name : 'New Safehouse'
    return (
        <div className="safehouse-link-placeholder">
            <i className="fa-solid fa-house-heart" aria-hidden="true"></i>
            <p className="character-value">{shown}</p>
        </div>
    )
}
