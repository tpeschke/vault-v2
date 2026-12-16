import { useState } from 'react'
import './Header.css'
import logo from '../../assets/images/logo-white.png'
import { Link, useLocation } from 'react-router-dom'
import LoginLogoutIcons from './icons/LoginLogoutIcons'

interface Props {
}

export default function Header({ }: Props) {
    const location = useLocation()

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
                    className='blank-sheets-menu'
                >
                    <i className="fa-solid fa-cards-blank"></i>
                    <div className="blank-sheets-panel">
                        <Link
                            to={'/v/blank'}
                        >
                            <i className="fa-solid fa-user"></i>
                            Blank Character
                        </Link>
                        <Link
                            to={'/s/blank'}
                        >
                            <i className="fa-solid fa-house-heart"></i>
                            Blank Safehouse
                        </Link>
                        <Link
                            to={'/c/blank'}
                            aria-current={location.pathname === '/c/blank' ? 'page' : undefined}
                        >
                            <i className="fa-solid fa-flag-swallowtail"></i>
                            Blank Clan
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
