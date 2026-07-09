import React, { useEffect, useState } from 'react'
import { da } from 'zod/v4/locales'
import { apiRequest } from '../../../services/Api';
import { API_ROUTES } from '../../../routes/api.routes';

export default function UserForm({ userRoleData, genderData, communicationData, countryData }) {
    const [communicationUserData, setcommunicationUserData] = useState([])
    const [isOpen, setIsOpen] = useState(false);
    const handleCommunication = (event) => {
        console.log(event.target.value);
        if (event.target.checked) {
            setcommunicationUserData([...communicationUserData, event.target.value])
        }
        else {
            setcommunicationUserData(communicationUserData.filter((value, index) => value != event.target.value))
        }
    }
    const userAddForm = async (event) => {
        event.preventDefault()
        const formData = new FormData(event.target)
        const data = Object.fromEntries(formData.entries())
        data.profileImage = data.profileImage.name
        data.commincateWith = communicationUserData
        const selectedCountry = countryData.find((value, index) => value.countryId == data.countryCode)
        data.countryCode = selectedCountry.phoneInternationalCode
        data.countryCodeName = selectedCountry.countryCode

        const res = await apiRequest("POST", API_ROUTES.user.userAdd, data, null, {
            showLoader: true,
            showToaster: true
        })
        console.log(res.errors);
        
    }



    return (
        <form onSubmit={userAddForm} className="mt-3 mt-xxl-4">
            <fieldset className="row">
                <div className="col-12">
                    <div className="field d-flex align-items-center gap-3">
                        <div className="user-image-edit">
                            <img

                                src="/assets/images/user-img.png"
                                className="img-fluid"
                                alt="Profile"
                            />

                            <label htmlFor="profileImage" style={{ cursor: "pointer" }} className="edit-btn-small">
                                <i className="demo-icon icon-edit-1"></i>
                            </label>

                            <input
                                type="file"
                                id="profileImage"
                                accept="image/*"
                                name='profileImage'
                                style={{ display: "none" }}
                            />
                        </div>

                        <h3 className="mb-0">
                            <label
                                htmlFor="profileImage"
                                className="text-btn fw-semibold text-start"
                                style={{ cursor: "pointer" }}
                            >
                                Upload a Profile Photo
                            </label>
                        </h3>
                    </div>
                </div>
                <div className="col-12 mt-2">
                    <h3 className="fw-bold mt-4">Personal Information</h3>
                    <hr className="mb-2" />
                </div>
                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="firstName" className="fw-semibold">
                            First Name <span className="danger-color">*</span>
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            className="form-control"
                            required=""
                        />
                    </div>
                </div>
                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="lastName" className="fw-semibold">
                            Last Name <span className="danger-color">*</span>
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            className="form-control"
                            required=""
                        />
                    </div>
                </div>
                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="birthDay" className="fw-semibold">
                            Birthday
                        </label>
                        <input
                            type="date"
                            id="date"
                            name="birthDay"
                            className="form-control"
                        />
                    </div>
                </div>
                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="gender" className="fw-semibold">
                            Gender
                        </label>
                        <select name='gender' className="form-select">
                            {
                                genderData.map((value, index) => <option key={value.id} value={value.id}>{value.name}</option>)
                            }


                        </select>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="userName" className="fw-semibold">
                            Username <span className="danger-color">*</span>
                        </label>
                        <input
                            type="text"
                            name="userName"
                            className="form-control"
                            required=""
                        />
                    </div>
                </div>
                <div className="col-12 mt-2">
                    <h3 className="fw-bold mt-4">Address Details</h3>
                    <hr className="mb-2" />
                </div>
                <div className="col-sm-6 col-xl-8 mt-3">
                    <div className="form-group">
                        <label htmlFor="address" className="fw-semibold">
                            Address
                        </label>
                        <textarea type="text" name="address" className="form-control" />
                    </div>
                </div>

                <div className="col-12 mt-2">
                    <h3 className="fw-bold mt-4">Contact and Additional Details</h3>
                    <hr className="mb-2" />
                </div>
                <div className="col-sm-6 col-xl-4 mt-3" >
                    <div className="form-group">
                        <label htmlFor="contactNumber" className="fw-semibold">
                            Contact Number <span className="danger-color">*</span>
                        </label>

                        <div className="input-group" >
                            <select
                                name="countryCode"
                                id="countryCode"
                                className="form-select"
                                style={{ maxWidth: "100px", cursor: "pointer" }}
                            >
                                <option value="">+1</option>
                                {
                                    countryData.map((value, index) => <option value={value.countryId} >({value.phoneInternationalCode})  {value.countryName}</option>)
                                }

                                <div className='w-full'></div>

                            </select>

                            <input
                                type="text"
                                name="contactNumber"
                                id="contactNumber"
                                className="form-control"
                                placeholder="Enter Contact Number"
                                maxLength={15}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="email" className="fw-semibold">
                            Email <span className="danger-color">*</span>
                        </label>
                        <div className="field-icon">
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                id="email"
                            />
                            {/* <i className="demo-icon icon-eye-line" /> */}
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="role" className="fw-semibold">
                            Role
                        </label>
                        <select name='role' className="form-select">
                            {
                                userRoleData.map((value, index) => <option key={value.id} value={value.id}>{value.role}</option>)
                            }

                        </select>
                    </div>
                </div>

                <div className="col-sm-6 col-xl-4 mt-3">
                    <div className="form-group">
                        <label htmlFor="role" className="fw-semibold">
                            Able to communicate with <span className="danger-color">*</span>

                        </label>

                    </div>
                    <div className='d-flex gap-3 mt-2'>
                        {
                            communicationData.map((value, index) => {
                                return (
                                    <label key={value.id} className="custom-checkbox ">
                                        <input
                                            type="checkbox"
                                            name='commincateWith'
                                            className="child-checkbox"
                                            onChange={handleCommunication}
                                            value={value.name}
                                            defaultChecked=""
                                        />
                                        <span className="checkmark" />
                                        {value.description}
                                    </label>
                                )
                            })
                        }



                    </div>
                </div>
                <div className="col-12 mt-3 mt-xxl-4">
                    <div className="d-flex flex-wrap justify-content-end gap-3">
                        <button className="btn main-btn border-btn">Cancel</button>
                        <button type='submit' className="btn main-btn w-auto">Save</button>
                    </div>
                </div>
            </fieldset>
        </form>
    )
}
