import { CharacterHomeInfo } from "@vault/common/interfaces/characterInterfaces"
import { SafehouseHomeInfo } from "@vault/common/interfaces/safehouse/safehouse"
import { ClanHomeInfo } from "@vault/common/interfaces/clan/clan"
import { DeleteCharacterFunction } from "../../../../hooks/UsersCharactersHook"
import { DeleteSafehouseFunction } from "../../../../hooks/UsersSafehousesHook"
import { DeleteClanFunction } from "../../../../hooks/UsersClansHook"
import CharacterRowDisplay from "../charactersRowDisplay/CharacterRowsDisplay"
import HomeFooter from "../homeFooter/HomeFooter"
import Safehouses from "../safehouses/Safehouses"
import Clans from "../clans/Clans"

interface Props {
    usersCharacters: CharacterHomeInfo[] | null
    deleteCharacter: DeleteCharacterFunction
    addCharacter: () => void
    safehouses: SafehouseHomeInfo[] | null
    addSafehouse: () => void
    deleteSafehouse: DeleteSafehouseFunction
    clans: ClanHomeInfo[] | null
    addClan: () => void
    deleteClan: DeleteClanFunction
}

export default function V2CharacterDisplay({
    usersCharacters,
    deleteCharacter,
    addCharacter,
    safehouses,
    addSafehouse,
    deleteSafehouse,
    clans,
    addClan,
    deleteClan
}: Props) {
    return (
        <>
            <div className="card">
                <div className="home-shell-heading">
                    <i className="fa-solid fa-users"></i>
                    <h1>Your Characters</h1>
                </div>
                <CharacterRowDisplay usersCharacters={usersCharacters} deleteCharacter={deleteCharacter} />
                <HomeFooter numberOfCharacters={usersCharacters?.length} addCharacter={addCharacter} />
            </div>
            <div className="card">
                <div className="home-shell-heading">
                    <i className="fa-solid fa-house-heart"></i>
                    <h1>Your Safehouses</h1>
                </div>
                <Safehouses safehouses={safehouses} onAdd={addSafehouse} onDelete={deleteSafehouse} />
            </div>
            <div className="card">
                <div className="home-shell-heading">
                    <i className="fa-solid fa-flag-swallowtail"></i>
                    <h1>Your Clans</h1>
                </div>
                <Clans clans={clans} onAdd={addClan} onDelete={deleteClan} />
            </div>
        </>
    )
}
