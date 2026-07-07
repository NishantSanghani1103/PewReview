import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
// For CRA use:
// const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const defaultOptions = {
  showLoader: false,
  showToast: false,
  useToken: false,
};

// Optional Loader Functions
let showLoaderFn = () => {};
let hideLoaderFn = () => {};

// Optional Toast Functions
let successToast = () => {};
let errorToast = () => {};

export const setApiHelpers = ({
  showLoader,
  hideLoader,
  success,
  error,
}) => {
  if (showLoader) showLoaderFn = showLoader;
  if (hideLoader) hideLoaderFn = hideLoader;
  if (success) successToast = success;
  if (error) errorToast = error;
};

export const apiRequest = async (
  method,
  endpoint,
  body = null,
  params = null,
  options = {}
) => {
  const mergedOptions = {
    ...defaultOptions,
    ...options,
  };

  if (mergedOptions.showLoader) {
    showLoaderFn();
  }

  try {
    let token = "";

    if (mergedOptions.useToken) {
      token = localStorage.getItem("TOKEN");
    }

    const isFormData = body instanceof FormData;

    const headers = {
      "Cache-Control": "no-cache",
    };

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await axios({
      method,
      url: `${API_BASE_URL}/${endpoint}`,
      data: body,
      params,
      headers,
    });

    if (mergedOptions.showToast) {
      successToast(response.data.message);
    }

    return response.data;
  } catch (error) {
    const err = error.response?.data;

    if (err?.error) {
      errorToast(err.error);
    } else {
      errorToast(err?.message || "Network Error");
    }

    throw {
      message: err?.message,
      code: error.response?.status,
      status: false,
    };
  } finally {
    if (mergedOptions.showLoader) {
      hideLoaderFn();
    }
  }
};