import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Logo from '../share/Logo';
import useAuth from '../../hooks/useAuth';
import { getUserRole } from '../../api/getUserRole';


const NavBar = () => {
     const { user , loading , logOut } = useAuth(); 
     console.log(user);
     const [role, setRole] = useState(""); 
     const handleLogout = () => {
        localStorage.removeItem("authToken"); 
        logOut(); 
     }; 
     useEffect(() => {
        const fetchedRole = async () => {
            const result = await getUserRole(); 
            setRole(result)
        };  
        fetchedRole(); 
     }, [setRole])

    const listItems = <>
        <li>
            <Link to="/"className="btn btn-sm mr-1 md:mr-2 lg:mr-3 btn-ghost text-primary hover:bg-primary hover:text-primary-content">
                Home
            </Link>
        </li>

        <li>
            <Link to="/clubs"
                className="btn btn-sm mr-1 md:mr-2 lg:mr-3 btn-ghost text-secondary hover:bg-secondary hover:text-secondary-content">
                Clubs
            </Link>
        </li>

        <li>
            <Link to="/events" className="btn btn-sm mr-1 md:mr-2 lg:mr-3 btn-ghost text-success hover:bg-success hover:text-success-content">
                Events
            </Link>
        </li>
    </>
    const navBarEnd = <>
        {user ? <>
            
            <div>
                <p className='text-sm md:textarea-md lg:text-lg font-semibold md:font-bold mr-2 md:mr-3 lg:mr-4'>Welcome, {user?.displayName && user?.displayName}</p>
            </div>
            
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full">
                        <img
                            alt="Tailwind CSS Navbar component"
                            src={`${user?.photoURL ? user?.photoURL : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}`} />
                    </div>
                </div>
                <ul
                    tabIndex="-1"
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                        <Link to={`/dashboard/${role}/profile`} className="justify-between">
                            Profile
                            <span className="badge">New</span>
                        </Link>
                    </li>
                    <li><Link to={`/dashboard/${role === "clubManager" ? "manager" : role}`}>Dashboard</Link></li>
                    <li><button onClick={handleLogout}>Logout</button></li>
                </ul>
            </div>
        </> 
        :
            <>
            {
                loading ? <> 
                        <span className='loading loading-ring'></span>
                 </> 
                    : 
                        <>
                            <Link className='btn btn-sm btn-primary hover:btn-secondary mr-1 md:mr-2 lg:mr-3' to={'/login'}>Login</Link>
                            <Link className='btn btn-sm btn-primary hover:btn-secondary mr-1 md:mr-2 lg:mr-3' to={'/register'}>Register</Link>
                        </>
            }
             </>
         }

    </>

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            
                            {listItems}
                        </ul>
                    </div>
                    <Logo/>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {listItems}
                    </ul>
                </div>
                <div className="navbar-end">
                    {navBarEnd}
                </div>
            </div>
        </div>
    );
};

export default NavBar;