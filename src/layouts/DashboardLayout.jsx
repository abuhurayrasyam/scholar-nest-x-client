import React from 'react';
import { NavLink, Outlet } from 'react-router';
import Logo from '../components/Logo';
import { FaHome, FaUserEdit } from 'react-icons/fa';

const DashboardLayout = () => {

    const navLinks = (
        <>
            <NavLink to="/dashboard" end className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> Home</NavLink>
            <NavLink to="/dashboard/my-profile" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> My Profile</NavLink>
            <NavLink to="/dashboard/my-applications" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> My Applications</NavLink>
            <NavLink to="/dashboard/my-reviews" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> My Reviews</NavLink>
            <NavLink to="/dashboard/add-scholarship" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> Add Scholarship</NavLink>
            <NavLink to="/dashboard/manage-scholarships" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> Manage Scholarships</NavLink>
            <NavLink to="/dashboard/all-reviews" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> All Reviews</NavLink>
            <NavLink to="/dashboard/all-applied-scholarships" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> All Applied Scholarships</NavLink>
            <NavLink to="/dashboard/manage-users" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> Manage Users</NavLink>
            <NavLink to="/dashboard/admin-analytics-chart" className="flex text-sm md:text-xl items-center gap-2 mb-2"><FaHome /> Admin Analytics Chart</NavLink>
        </>
    )

    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">

                <div className="navbar bg-base-200 w-full ">
                    <div className="flex-none ">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-6 w-6 stroke-current text-primary"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            </svg>
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2 lg:hidden text-primary font-bold">Dashboard</div>
                </div>
                <div className='bg-base-100 min-h-screen'>
                    <Outlet></Outlet>
                </div>
            </div>

            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu bg-accent text-neutral font-bold text-md md:text-xl min-h-full w-80 p-4"> 
                    <div className='mb-5'><Logo></Logo></div>
                    {navLinks}
                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;