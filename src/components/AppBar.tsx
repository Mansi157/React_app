'use client'
import Link from "next/link";
import { useContext } from "react";
import { AppThemeContext } from "./context/AppThemeContext";

export default function AppBar() {
     function handleSwitch(){

     theme.changeTheme(theme.mode === 'dark'?'light' : 'dark')
      console.log(theme.mode)
     }
    const theme=useContext(AppThemeContext);
    return (
        <div>
            <nav className={`navbar navbar-${theme.mode}  bg-${theme.mode}`}>
                <div className="container-fluid">
                    <Link className="navbar-brand" href="#">Next.js</Link>
                    <ul className="nav">
                        <li className="nav-item">
                            <Link className="navbar-brand active" aria-current="page" href="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/login">Login</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/products">Product</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/gadgets">Gadgets</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/viewCart">Cart</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/customer">Customer</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="navbar-brand" href="/suppliers">Supplier</Link>
                        </li>

                        <li className="nav-item">
                            <button className="btn btn-warning" onClick={handleSwitch}>Switch Theme</button>
                        </li>

                    </ul>

                </div>
            </nav>
        </div>
    )
}