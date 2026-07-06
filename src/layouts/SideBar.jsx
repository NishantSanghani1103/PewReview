import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function SideBar({ mobileSlideBar, setmobileSlideBar }) {
    return (
        <div id="wrapper" className={`content-wrapper ${mobileSlideBar ? 'toggled' : ''}`}>
            {/* sidebar start */}
            <aside id="sidebar">
                <div className="sidebar-menu-section">
                    <ul>
                        <li onClick={() => setmobileSlideBar(false)} >
                            <NavLink
                                to="/admin/dashboard">
                                <i className="demo-icon icon-dashboard" />
                                <span>Dashboard</span>
                            </NavLink>
                        </li>
                        <li onClick={()=>setmobileSlideBar(false)}>
                            <NavLink to="/admin/activity">
                                <i className="demo-icon icon-activity" />
                                <span>Activity</span>
                            </NavLink>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-roles" />
                                <span>Events</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-location-2" />
                                <span>Venues</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-roles-permission" />
                                <span>Roles &amp; Permission</span>
                            </a>
                        </li>
                        <li  onClick={() => setmobileSlideBar(false)}>
                            <NavLink to="/admin/manage-user">
                                <i className="demo-icon icon-manage-user" />
                                <span>Manage Users</span>
                            </NavLink>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-manage-end-users" />
                                <span>Manage End Users</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-support-ticket" />
                                <span>Support Ticket</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-messaging-1" />
                                <span>Messaging</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-reported-uses" />
                                <span>Reported Users</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-leaderboard" />
                                <span>Leaderboard</span>
                            </a>
                        </li>
                        <li>
                            <a href="javascript:void(0);">
                                <i className="demo-icon icon-manage-badges" />
                                <span>Manage Badges</span>
                            </a>
                        </li>
                        <li className="has-submenu">
                            <a
                                href="javascript:void(0);"
                                className="submenu-toggle d-flex w-100 justify-content-between"
                            >
                                <span>
                                    <i className="demo-icon icon-masters" />
                                    <span>Masters</span>
                                </span>
                                <i className="demo-icon icon-down-arrow" />
                            </a>
                            <ul className="submenu">
                                <li>
                                    <a href="javascript:void(0);">Category Master</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);">Sub-Category Master</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);">Prohibited Words Master</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);">Holiday Master</a>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </aside>
            {/* sidebar end */}
            {/* right content start */}
            <div className="content-inside">
                <Outlet />
            </div>
            {/* right content end */}
        </div>
    )
}
