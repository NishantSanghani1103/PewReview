import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate()
    return (
        <>
            {/* Main Wrapper Start */}
            <div id="wrapper" className="login-page">
                <div className="login-section">
                    <div className="login-inner-column">
                        <div className="row">
                            <div className="col-12 text-center">
                                <a href="javascript:void(0);" className="login-logo">
                                    <img src="/assets/images/logo.svg" alt="logo" title="Logo" />
                                </a>
                            </div>
                            <div className="col-12">
                                <form action="dashboard.html">
                                    <fieldset className="row">
                                        <div className="col-12 form-group">
                                            <label htmlFor="email-address" className="fw-semibold">
                                                Email Address
                                            </label>
                                            <input
                                                type="text"
                                                name="email-address"
                                                className="form-control"
                                                placeholder="Enter Your Email Address"
                                            />
                                        </div>
                                        <div className="col-12 form-group">
                                            <label htmlFor="password" className="fw-semibold">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                name="password"
                                                className="form-control"
                                                placeholder="Enter Your Password"
                                            />
                                        </div>
                                        <div className="col-12 round-checkbox">
                                            <label className="custom-checkbox fw-medium mb-0">
                                                Remember me
                                                <input type="checkbox" className="child-checkbox" />
                                                <span className="checkmark" />
                                            </label>
                                        </div>
                                        <div className="col-12 form-group">
                                            <button type='button' onClick={()=>navigate("admin/dashboard")} className="btn main-btn w-100">Login</button>
                                        </div>
                                        <div className="col-12 form-group">
                                            <p className="m-0 d-flex flex-wrap justify-content-center gap-1">
                                                <a href="#" className="basic-links dark-links fw-bold">
                                                    Forgot Password?
                                                </a>
                                                <span className="fw-medium">
                                                    Click here to recover password
                                                </span>
                                            </p>
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}
