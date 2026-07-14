/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../../../../services/Api'
import { API_ROUTES } from '../../../../routes/api.routes'
import RoleRow from '../../components/RoleRow'

export default function RoleAndPermission() {
    const [roleData, setroleData] = useState([])
    const [customSearch, setcustomSearch] = useState("")
    const getRole = async () => {
        const res = await apiRequest("POST", API_ROUTES.role.roleList, { page: 1, pageSize: 10 ,customSearch },null, {
            showLoader: true,
        })
        setroleData(res.data.data);

    }
    const handleRoleDelete = async (id) => {
        if (confirm("Are You Want To Delete Role ?")) {

            const res = await apiRequest("DELETE", API_ROUTES.role.roleDelete(id), null, null, {
                showLoader: true,
                showToaster: true
            })
            if (res.status) {
                getRole()
            }
        }

    }
    const handleToggle = async (id, checked) => {
        console.log(id,checked);
        const checkedValue = Boolean(checked)
        const payload = {
            isActive: checkedValue,
        };
        console.log(typeof checked);

        if (confirm("Are You Want To Update Status ?")) {
            const res = await apiRequest("PUT", API_ROUTES.role.roleStatusEdit(id), payload, null, {
                showToaster: true,
                showLoader: true
            })
            console.log(res);

            if (res.status) {
                getRole()
            }
        }
    }
    useEffect(() => {
        getRole()
    }, [customSearch])

    return (
        <div className="container-fluid">
            <div className="col mb-3">
                <h2 className="page-title">Role & Permission</h2>
            </div>
            <div className="tabbar-section">
                <div className="row align-items-center gap-3">
                    <div className="col-12 col-lg-auto">
                        <form className="d-md-flex searchbar align-items-center" role="search">
                            <input
                                className="form-control search-input"
                                type="search"
                                placeholder="Search"
                                aria-label="Search"
                                onChange={(e) => setcustomSearch(e.target.value)}
                            />
                            <button
                                className="btn btn-outline-primary search-toggle"
                                type="button"
                            >
                                <i className="demo-icon icon-search" />
                            </button>
                        </form>
                    </div>
                    <div className="col-12 col-lg">
                        <div className="btn-list d-flex justify-content-lg-end flex-wrap gap-2 gap-md-3 text-end">

                            <Link
                                to="/admin/role-and-permission/add"
                                className="btn main-btn border-btn blue-btn"
                                style={{
                                    background: "linear-gradient(90deg, rgb(193, 39, 45) 0%, rgb(0 0 0 / 92%) 100%)",
                                    color: "white"
                                }}
                            >
                                Add
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12 mt-3 mt-xxl-4">
                        <div className="table-responsive">
                            <table className="table">
                                <thead className="table-dark">
                                    <tr>

                                        <th style={{ width: "100px" }}>Action</th>
                                        <th>Role Name</th>
                                        <th style={{ width: "500px" }}>Description</th>
                                        <th>No. of Users</th>
                                        <th>Status</th>

                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        roleData.map((value, index) => <RoleRow key={value.id}
                                            value={value}
                                            onDelete={handleRoleDelete}
                                            onToggle={handleToggle}
                                        />)
                                    }


                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
