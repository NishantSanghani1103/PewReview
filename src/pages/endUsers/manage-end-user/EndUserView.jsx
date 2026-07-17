import React, { useEffect, useState } from 'react'
import { apiRequest } from '../../../services/Api'
import { useParams } from 'react-router-dom'
import { API_ROUTES } from '../../../routes/api.routes'
import { Grid, GridColumn } from '@progress/kendo-react-grid';
const gunData = [
    {
        id: 1,
        gunName: "Andrew Abbott",
        categoryName: "Handgun",
        manufacturerName: "Glock",
        details: "Glock 19 Gen5, 9mm semi-automatic pistol.",
        images: "5 Images",
        ammunition: "9mm",
        createdOn: "17 May 2024",
        approvalStatus: "Approved",
        isActive: true
    }
];
const ActionCell = (props) => {
    console.log(props);
    
    return (
        <td {...props.tdProps}>
            <div className="d-flex gap-2 align-items-center">

                <a
                    href="javascript:void(0)"
                    className="small-square-btn edit-btn"
                >
                    <i className="demo-icon icon-eye-line"></i>
                </a>

                <a
                    href="javascript:void(0)"
                    className="small-square-btn danger-btn"
                >
                    <i className="demo-icon icon-delete-1"></i>
                </a>

            </div>
        </td>
    );
};
const StatusCell = (props) => {
    return (
        <td {...props.tdProps}>
            <div className="form-check form-switch mb-0">
                <input
                    className="form-check-input"
                    type="checkbox"
                    checked={props.dataItem.isActive}
                    readOnly
                />
                <label className="form-check-label"></label>
            </div>
        </td>
    );
};
const DetailsCell = (props) => {
    return (
        <td {...props.tdProps}>
            <p className="mb-0">
                {props.dataItem.details}
            </p>
        </td>
    );
};
export default function EndUserView() {
    const { id } = useParams()

    const [manageUserSingleData, setmanageUserSingleData] = useState(null)
    const manageEndUserSingleView = async () => {
        const res = await apiRequest("GET", API_ROUTES.endUser.endUserSingleView(id), null, null, {
            showLoader: true
        })
        console.log(res.data);
        setmanageUserSingleData(res.data)
    }
    useEffect(() => {
        manageEndUserSingleView()
    }, [id])
    return (
        <>


            < div className="container-fluid" >
                <div className="tabbar-section">
                    <div className="row">
                        <div className="col-12">
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb m-0">
                                    <li className="breadcrumb-item">
                                        <i className="demo-icon icon-down-arrow" />
                                    </li>
                                    <li className="breadcrumb-item">
                                        <a href="javascript:void(0);">
                                            <h2>View End Users</h2>
                                        </a>
                                    </li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-5 col-lg-4 mt-3 mt-xxl-4">
                            <div className="border-contents">
                                <div className="row align-items-end gap-1">
                                    <div className="col">
                                        <div className="user-image-edit small-profile">
                                            <img src="/assets/images/user-img.png" className="img-fluid" />
                                        </div>
                                        <p className="fw-semibold dark-color mt-2 mb-0 d-flex align-items-center gap-1 text-nowrap">
                                            {manageUserSingleData?.fullName} <i className="demo-icon icon-verified" />
                                        </p>
                                        <p className="fw-medium mb-0 text-nowrap">{manageUserSingleData?.userName}</p>
                                    </div>
                                    <div className="col-auto">
                                        <p className="fw-medium mb-0">Private Account</p>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12">
                                        <ul className="separater-list ps-0 d-flex flex-wrap mt-3">
                                            <li>
                                                <p className="dark-color fw-semibold large mb-0">{manageUserSingleData?.postsCount}</p>
                                                <p className="mb-0">Post</p>
                                            </li>
                                            <li>
                                                <p className="dark-color fw-semibold large mb-0">{manageUserSingleData?.followersCount}</p>
                                                <p className="mb-0">Followers</p>
                                            </li>
                                            <li>
                                                <p className="dark-color fw-semibold large mb-0">{manageUserSingleData?.followingCount}</p>
                                                <p className="mb-0">Following</p>
                                            </li>
                                        </ul>
                                        <p className="mt-3">
                                            <span className="dark-color fw-semibold">Home Ranges:</span>{" "}
                                            {manageUserSingleData?.userHomeRanges?.length == 0 && '-'}
                                        </p>
                                        <p className="mt-3">
                                            <span className="dark-color fw-semibold">Favorite Pew:</span>{" "}
                                            {manageUserSingleData?.favouritePew?.length == 0 && '-'}
                                        </p>
                                        <p className="mt-3">
                                            <span className="dark-color fw-semibold">
                                                About/Description:
                                            </span>
                                            <br /> I am very gun passionate person
                                        </p>
                                    </div>
                                    <div className="col-12">
                                        <ul className="d-flex justify-content-between align-items-center">
                                            <li>
                                                <p className="large dark-color fw-semibold">Badges Earned</p>
                                            </li>
                                            <li>
                                                <p>
                                                    <a href="#" className="basic-links grey-links">
                                                        View All
                                                    </a>
                                                </p>
                                            </li>
                                        </ul>
                                        <ul className="d-flex flex-wrap gap-2 badge-small justify-content-between align-items-center">
                                            <li>
                                                <img
                                                    src="/assets/images/badge-1.svg"
                                                    className="img-fluid"
                                                    alt="badge-1"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-2.svg"
                                                    className="img-fluid"
                                                    alt="badge-2"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-1.svg"
                                                    className="img-fluid"
                                                    alt="badge-3"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-3.svg"
                                                    className="img-fluid"
                                                    alt="badge-4"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-1.svg"
                                                    className="img-fluid"
                                                    alt="badge-5"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-1.svg"
                                                    className="img-fluid"
                                                    alt="badge-6"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-4.svg"
                                                    className="img-fluid"
                                                    alt="badge-7"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-1.svg"
                                                    className="img-fluid"
                                                    alt="badge-8"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-2.svg"
                                                    className="img-fluid"
                                                    alt="badge-9"
                                                />
                                            </li>
                                            <li>
                                                <img
                                                    src="/assets/images/badge-1.svg"
                                                    className="img-fluid"
                                                    alt="badge-10"
                                                />
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-7 col-lg-8 mt-3 mt-xxl-4">
                            <form action="#">
                                <fieldset className="row">
                                    <div className="col-12">
                                        <h3 className="fw-bold">User Details</h3>
                                        <hr className="mb-2" />
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        <div className="form-group">
                                            <label htmlFor="first-name" className="fw-semibold">
                                                First Name <span className="danger-color">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                readOnly
                                                name="first-name"
                                                className="form-control text-capitalize"
                                                defaultValue={manageUserSingleData?.firstName}
                                                required=""
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        <div className="form-group">
                                            <label htmlFor="last-name" className="fw-semibold">
                                                Last Name <span className="danger-color">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="last-name"
                                                readOnly
                                                className="form-control text-capitalize"
                                                defaultValue={manageUserSingleData?.lastName}
                                                required=""
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        <div className="form-group">
                                            <label htmlFor="birthday" className="fw-semibold">
                                                Birthday
                                            </label>
                                            <input
                                                type="date"
                                                id="date"
                                                name="birthday"
                                                readOnly
                                                className="form-control text-capitalize"
                                                defaultValue={manageUserSingleData?.birthDate}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        <div className="form-group">
                                            <label htmlFor="gender" className="fw-semibold">
                                                Gender
                                            </label>
                                            <select readOnly defaultValue={manageUserSingleData?.gender} className="form-select">
                                                <option>Male</option>
                                                <option>Female</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        <div className="form-group">
                                            <label htmlFor="email" className="fw-semibold">
                                                Email <span className="danger-color">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                readOnly
                                                className="form-control text-capitalize"
                                                defaultValue={manageUserSingleData?.email}
                                                id="email"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        <div className="form-group">
                                            <label htmlFor="contact-no" className="fw-semibold">
                                                Contact Number <span className="danger-color">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="contact-no"
                                                readOnly
                                                className="form-control text-capitalize"
                                                defaultValue={manageUserSingleData?.contectNumber ? manageUserSingleData?.contectNumber : '-'}
                                                id="contactNo"
                                                maxLength={10}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6 mt-3">
                                        {
                                            manageUserSingleData?.userDocument?.length !== 0
                                            &&
                                            manageUserSingleData?.userDocument?.map((value, index) => {
                                                return (
                                                    <div className="form-group">
                                                        <label htmlFor="contactNo" className="fw-semibold">
                                                            Uploaded Documents
                                                        </label>

                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            value={`Document ${index + 1}`}
                                                            readOnly
                                                        />

                                                    </div>
                                                )
                                            })


                                        }
                                    </div>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                    <div className="tabbar-section mt-4 mt-xxl-5">
                        <div className="row">
                            <div className="col-12">

                                <ul className="nav nav-tabs" id="myTab" role="tablist">
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className="nav-link active"
                                            id="nav-one-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#nav-one-tab-pane"
                                            type="button"
                                            role="tab"
                                            aria-controls="nav-one-tab-pane"
                                            aria-selected="true"
                                        >
                                            Upload Gun
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className="nav-link"
                                            id="nav-two-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#nav-two-tab-pane"
                                            type="button"
                                            role="tab"
                                            aria-controls="nav-two-tab-pane"
                                            aria-selected="false"
                                        >
                                            Venues
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className="nav-link "
                                            id="nav-three-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#nav-three-tab-pane"
                                            type="button"
                                            role="tab"
                                            aria-controls="nav-three-tab-pane"
                                            aria-selected="true"
                                        >
                                            Events
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className="nav-link"
                                            id="nav-four-tab"
                                            data-bs-toggle="tab"
                                            data-bs-target="#nav-four-tab-pane"
                                            type="button"
                                            role="tab"
                                            aria-controls="nav-four-tab-pane"
                                            aria-selected="false"
                                        >
                                            Activities
                                        </button>
                                    </li>
                                </ul>
                                {/* Shared Content: Tab + Accordion */}
                                <div className="tab-content accordion" id="myTabContent">
                                    <div
                                        className="tab-pane fade accordion-item"
                                        id="nav-one-tab-pane"
                                        role="tabpanel"
                                        aria-labelledby="nav-one-tab"
                                        tabIndex={0}
                                    >
                                        <h2 className="accordion-header d-lg-none" id="headingOne">
                                            <button
                                                className="accordion-button"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseOne"
                                                aria-expanded="true"
                                                aria-controls="collapseOne"
                                            >
                                                Upload Gun
                                            </button>
                                        </h2>
                                        <div
                                            id="collapseOne"
                                            className="accordion-collapse collapse show d-lg-block"
                                            aria-labelledby="headingOne"
                                            data-bs-parent="#myTabContent"
                                        >
                                            <div className="accordion-body mt-3 mt-xxl-4">
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="table-responsive">
                                                            <Grid
                                                                className="table-wrapper"
                                                                data={gunData}
                                                                sortable
                                                               
                                                                pageable={{
                                                                    buttonCount: 5,
                                                                    pageSizes: [10, 20, 50],
                                                                    info: true,
                                                                    previousNext: true,
                                                                    type: "numeric"
                                                                }}
                                                            >

                                                                <GridColumn
                                                                    title="Action"
                                                                    width="120px"
                                                                    cells={{ data: ActionCell }}
                                                                />

                                                                <GridColumn
                                                                    field="gunName"
                                                                    title="Gun Name"
                                                                />

                                                                <GridColumn
                                                                    field="categoryName"
                                                                    title="Category Name"
                                                                />

                                                                <GridColumn
                                                                    field="manufacturerName"
                                                                    title="Manufacturer Name"
                                                                />

                                                                <GridColumn
                                                                    title="Details"
                                                                    width="280px"
                                                                    cells={{ data: DetailsCell }}
                                                                />

                                                                <GridColumn
                                                                    field="images"
                                                                    title="Images"
                                                                />

                                                                <GridColumn
                                                                    field="ammunition"
                                                                    title="Ammunition"
                                                                />

                                                                <GridColumn
                                                                    field="createdOn"
                                                                    title="Created On"
                                                                />

                                                                <GridColumn
                                                                    field="approvalStatus"
                                                                    title="Approval Status"
                                                                />

                                                                <GridColumn
                                                                    title="Status"
                                                                    width="110px"
                                                                    cells={{ data: StatusCell }}
                                                                />

                                                            </Grid>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* <div
                                        className="tab-pane fade accordion-item"
                                        id="nav-two-tab-pane"
                                        role="tabpanel"
                                        aria-labelledby="nav-two-tab"
                                        tabIndex={0}
                                    >
                                        <h2 className="accordion-header d-lg-none" id="headingTwo">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseTwo"
                                                aria-expanded="false"
                                                aria-controls="collapseTwo"
                                            >
                                                Venues
                                            </button>
                                        </h2>
                                        <div
                                            id="collapseTwo"
                                            className="accordion-collapse collapse d-lg-block"
                                            aria-labelledby="headingTwo"
                                            data-bs-parent="#myTabContent"
                                        >
                                            <div className="accordion-body mt-3 mt-xxl-4">
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="table-responsive">
                                                            <table className="table">
                                                                <thead className="table-dark">
                                                                    <tr>
                                                                        <th>Action</th>
                                                                        <th>Host Name</th>
                                                                        <th>Event Name</th>
                                                                        <th>Date &amp; Time</th>
                                                                        <th>Address</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Andrew Abbott</td>
                                                                        <td>Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="tab-pane fade show active accordion-item"
                                        id="nav-three-tab-pane"
                                        role="tabpanel"
                                        aria-labelledby="nav-three-tab"
                                        tabIndex={0}
                                    >
                                        <h2 className="accordion-header d-lg-none" id="headingThree">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseThree"
                                                aria-expanded="false"
                                                aria-controls="collapseThree"
                                            >
                                                Events
                                            </button>
                                        </h2>
                                        <div
                                            id="collapseThree"
                                            className="accordion-collapse collapse d-lg-block"
                                            aria-labelledby="headingThree"
                                            data-bs-parent="#myTabContent"
                                        >
                                            <div className="accordion-body mt-3 mt-xxl-4">
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="table-responsive">
                                                            <table className="table">
                                                                <thead className="table-dark">
                                                                    <tr>
                                                                        <th>Action</th>
                                                                        <th>Host Name</th>
                                                                        <th>Event Name</th>
                                                                        <th>Date &amp; Time</th>
                                                                        <th>Address</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Andrew Abbott</td>
                                                                        <td>Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                    <div className="col-12 mt-3 mt-xxl-4">
                                                        <div className="d-flex flex-wrap justify-content-end gap-3">
                                                            <button className="btn main-btn border-btn">
                                                                Cancel
                                                            </button>
                                                            <button className="btn main-btn w-auto">Save</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="tab-pane fade accordion-item"
                                        id="nav-four-tab-pane"
                                        role="tabpanel"
                                        aria-labelledby="nav-four-tab"
                                        tabIndex={0}
                                    >
                                        <h2 className="accordion-header d-lg-none" id="headingFour">
                                            <button
                                                className="accordion-button collapsed"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseFour"
                                                aria-expanded="false"
                                                aria-controls="collapseThree"
                                            >
                                                Activities
                                            </button>
                                        </h2>
                                        <div
                                            id="collapseFour"
                                            className="accordion-collapse collapse d-lg-block"
                                            aria-labelledby="headingFour"
                                            data-bs-parent="#myTabContent"
                                        >
                                            <div className="accordion-body mt-3 mt-xxl-4">
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="table-responsive">
                                                            <table className="table">
                                                                <thead className="table-dark">
                                                                    <tr>
                                                                        <th>Action</th>
                                                                        <th>Host Name</th>
                                                                        <th>Event Name</th>
                                                                        <th>Date &amp; Time</th>
                                                                        <th>Address</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Andrew Abbott</td>
                                                                        <td>Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Tom Curran</td>
                                                                        <td>GO Up meeting</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td>
                                                                            <span className="d-flex gap-2 align-items-center">
                                                                                <a
                                                                                    className="small-square-btn edit-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-eye-line" />
                                                                                </a>
                                                                                <a
                                                                                    className="small-square-btn danger-btn"
                                                                                    href="javascript:void(0);"
                                                                                >
                                                                                    <i className="demo-icon icon-delete-1" />
                                                                                </a>
                                                                            </span>
                                                                        </td>
                                                                        <td>Christopher Nolan</td>
                                                                        <td>Gun Meet Ups</td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Monday, 17 May 2024 3:30 am- 6:30 am
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p className="mb-0">
                                                                                Gun Club Association Member Meeting, Buriel
                                                                                club co. Ashville, NC
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}
