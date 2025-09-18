import { useContext, useState } from 'react'
import { Link, useLocation } from 'react-router-dom';

function AppBar() {
    const { pathname } = useLocation();

    return (
        <div className="app-bar">
            <nav className="app-bar-nav">
                <Link to="/leaderboard" className={`app-bar-item ${pathname == '/leaderboard' ? 'router-link-active router-link-exact-active' : 'no-select'}`}>
                    <div className='dot'></div>
                    <div className="app-bar-item-image">
                        <div className="exchange-image is-border-6">
                            <img src={'/images/leaderboard.svg'} />
                        </div>
                    </div>
                    <p>LeaderBoard</p>
                </Link>
                <Link to="/" className={`app-bar-item ${pathname == '/' ? 'router-link-active router-link-exact-active' : 'no-select'}`}>
                    <div className='dot'></div>
                    <div className="app-bar-item-image">
                        <div className="exchange-image is-border-6">
                            <img src={'/images/swap.svg'} />
                        </div>
                    </div>
                    <p>Swap</p>
                </Link>
                <Link to="/my-history" className={`app-bar-item ${pathname == '/my-history' ? 'router-link-active router-link-exact-active' : 'no-select'}`}>
                    <div className='dot'></div>
                    <div className="app-bar-item-image">
                        <div className="icon icon-mine">
                            <img src={'/images/ticket.svg'} /></div>
                    </div>
                    <p>My Tickets</p>
                </Link></nav>
        </div>
    )
}

export default AppBar;