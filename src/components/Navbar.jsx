import React from 'react'

const Navbar = () => {
    return (
        <div className="navbar max-w-screen-2xl container mx-auto bg-white px-5 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a className='text-2xl text-shadow-blue-900'>Home</a></li>
                    <li><a className='text-2xl text-shadow-blue-900'>Services</a></li>
                    <li><a className='text-2xl text-shadow-blue-900'>Blogs</a></li>
                    <li>
                        <details>
                            <summary className='text-1xl text-shadow-white'>Catagories</summary>
                            <ul className="text-center text-white space-y-4">
                                <li className="font-semibold text-1xl text-gray-800">Web <br /> Design</li>
                                <li className="font-semibold text-1xl text-gray-800">App <br /> Development</li>
                                <li className="font-semibold text-1xl text-gray-800">UI/UX <br />Design</li>
                                <li className="font-semibold text-1xl text-gray-800">Digital <br /> Marketing</li>
                            </ul>
                        </details>
                    </li>
                    </ul>
                </div>
                <img src="/logo.png" alt="" />
                <span className='text-1xl text-shadow-black'>WebCode</span>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><a className='text-1xl text-shadow-black'>Home</a></li>
                    <li><a className='text-1xl text-shadow-black'>Services</a></li>
                    <li><a className='text-1xl text-shadow-black'>Blogs</a></li>
                    <li>
                        <details>
                            <summary className='text-1xl text-shadow-black'>Catagories</summary>
                            <ul className="text-center text-white space-y-4">
                                <li className="font-semibold text-black">Web <br /> Design</li>
                                <li className="font-semibold text-gray-800">App <br /> Development</li>
                                <li className="font-semibold text-gray-800">UI/UX <br />Design</li>
                                <li className="font-semibold text-gray-800">Digital <br /> Marketing</li>
                            </ul>
                        </details>
                    </li>
                </ul>
            </div>
            <div className="navbar-end space-x-4">
                <a href="/Login" className="btn btn-outline btn-primary px-8 hidden sm:flex">Log In</a>
                 <a href="/pricing" className="btn btn-primary bg-primary text-white">Start Free Trial</a>
            </div>
        </div>
    )
}

export default Navbar
