import { NavLink } from "react-router-dom";

import "./index.css";

// Change labels, icons and paths here only
const NAV_ITEMS = [
    { label: "Home", icon: "🏠", to: "/" },
    { label: "Messages", icon: "💬", to: "/messages" },
    { label: "Customers", icon: "👥", to: "/customers" },
    { label: "Projects", icon: "📁", to: "/projects" },
    { label: "Resources", icon: "📦", to: "/resources" },
    { label: "Help", icon: "❓", to: "/help" },
];

const Header = () => (
    <div className="main-header">
        <header className="bbhead">
            <div className="bbhead-brand-wrap">
            <h1 className="bbdash-title">Bharat Bargain Admin Seller Hub</h1>
            </div>

            <nav className="bbhead-nav" aria-label="Main menu">
                <ul className="bbhead-menu">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label}>
                            <NavLink
                                to={item.to}
                                end={item.to === "/"}
                                title={item.label}
                                aria-label={item.label}
                                className={({ isActive }) =>
                                    isActive ? "bbhead-link bbhead-link-active" : "bbhead-link"
                                }
                            >
                                <span className="bbhead-icon" aria-hidden="true">
                                    {item.icon}
                                </span>
                                <span className="bbhead-label">{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    </div>
);

export default Header;