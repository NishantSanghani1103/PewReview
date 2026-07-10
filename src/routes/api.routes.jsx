export const API_ROUTES = {
    login: {
        login: "Login/Login"
    },
    dashboard: "dashboard/GetTopDashboardData",
    user: {
        getUserProfile: "User/GetUserProfile",
        userAdd: "User/add"
    },
    role: {
        roleList: "Role/List",
        roleView: "Role/Get",
        roleAdd: "Role/Add",
        roleDelete: (id) => `Role/Delete/${id}`,
        roleStatusEdit: (id) => `Role/UpdateStatus/${id}`
    },
    common: {
        gender: "Common/GetGenders",
        getCommincateWith: "common/GetCommincateWith",
        getCountry: "Common/country-codes"
    }
}