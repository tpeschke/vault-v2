import { useState } from 'react'
import './Header.css'
import logo from '../../assets/images/logo-white.png'
import { Link, useLocation } from 'react-router-dom'
import LoginLogoutIcons from './icons/LoginLogoutIcons'

interface Props {
}

export default function Header({ }: Props) {
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="header-shell">
            <div>
                <Link to={'/'}>
                    <img src={logo} />
                    <h1>Bonfire Character Vault</h1>
                </Link>
            </div>
            <div className='icon-shell'>
                <LoginLogoutIcons />
                <div
                    className={menuOpen ? 'blank-sheets-menu open' : 'blank-sheets-menu'}
                    onMouseLeave={() => setMenuOpen(false)}
                >
                    <button type="button" onClick={() => setMenuOpen((open) => !open)}>
                        <i className="fa-solid fa-cards-blank"></i>
                    </button>
                    <div className="blank-sheets-panel">
                        <Link
                            to={'/v/blank'}
                            aria-current={location.pathname === '/v/blank' ? 'page' : undefined}
                        >
                            <i className="fa-solid fa-user"></i>
                            View Blank Character Sheet
                        </Link>
                        <Link
                            to={'/s/blank'}
                            aria-current={location.pathname === '/s/blank' ? 'page' : undefined}
                        >
                            <i className="fa-solid fa-house-heart"></i>
                            View Blank Safehouse Sheet
                        </Link>
                    </div>
                </div>
                <Link to={'/'}>
                    <i className="fa-solid fa-house"></i>
                </Link>
            </div>
        </div>
    )
}
