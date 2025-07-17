import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext/AuthContext';
import Logo from '../Logo';
import SignOut from '../../features/auth/components/SignOut';
import UserAvatarTooltip from './UserAvatarTooltip';
import useUserRole from '../../hooks/useUserRole';
import Loading from '../Loading';

const Navbar = () => {

    const {user} = useContext(AuthContext);

    const { role, roleLoading } = useUserRole();

    const dashboardNameMap = {
        admin: 'Admin Dashboard',
        moderator: 'Moderator Dashboard',
        user: 'User Dashboard',
    };

    const navLinks = (
        <>
            <NavLink to={'/'} className={'m-2 cursor-pointer text-[15px] text-neutral hover:text-secondary font-bold'}>Home</NavLink>
            <NavLink to={'/all-scholarship'} className={'m-2 cursor-pointer text-[15px] text-neutral hover:text-secondary font-bold'}>All Scholarship</NavLink>
        </>
    )

    if (roleLoading) return <Loading></Loading>;

    return (
        <div className="bg-base-200 shadow-sm">
            <div className='navbar w-11/12 mx-auto'>
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navLinks}
                    </ul>
                    </div>
                    <h1 className="text-xl pb-1"><Logo></Logo></h1>
                </div>
                <div className="navbar-end hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {navLinks}
                    </ul>
                    {
                        user ? (
                            <>
                                <Link to={'/dashboard'} className="btn bg-primary text-white hover:bg-secondary mr-2">{dashboardNameMap[role] || 'User Dashboard'}</Link>
                                <SignOut></SignOut>
                            </>
                        ) : (
                            <>
                                <Link to={'/auth/signin'} className="btn bg-primary hover:bg-secondary text-white mr-2">SignIn</Link>
                            </>
                        )
                    }
                    <div className='hidden lg:block ml-1'><UserAvatarTooltip></UserAvatarTooltip></div>
                </div>
                <div className="navbar-end block lg:hidden space-x-1.5 items-center">
                    {
                        user ? (
                            <>
                                <div className="dropdown flex justify-end">
                                <div tabIndex={0} role="button" className="text-secondary p-3 lg:hidden">
                                    <UserAvatarTooltip></UserAvatarTooltip>
                                </div>
                                <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-primary rounded-box z-1 mt-3 w-52 p-2 shadow right-0"
                                >
                                    <Link to={'/dashboard'} className="btn bg-primary text-white hover:bg-secondary mb-2">{dashboardNameMap[role] || 'User Dashboard'}</Link>
                                    <SignOut></SignOut>
                                </ul>
                            </div>
                            </>
                        ) : (
                            <div className='flex justify-end items-center'>
                            <Link to={'/auth/signin'} className="btn bg-primary hover:bg-secondary text-white mr-2">SignIn</Link>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
};

export default Navbar;