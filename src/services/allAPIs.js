import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// 🔐 Auth APIs
export const registerAPI = (reqBody) => {
  return commonAPI('POST', `${serverURL}/api/register`, reqBody, {});
};

export const loginAPI = (reqBody) => {
  return commonAPI('POST', `${serverURL}/api/login`, reqBody, {});
};

export const googleloginAPI = (reqBody) => {
  return commonAPI('POST', `${serverURL}/api/google-login`, reqBody, {});
};

// 📚 Book APIs
export const uploadBookAPI = (reqBody, reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/addBook`, reqBody, reqHeader);
};

export const getHomeBookAPI = () => {
  return commonAPI('GET', `${serverURL}/api/HomeBooks`);
};

export const getAllBookAPI = (searchKey , reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/AllBook?search=${searchKey}`, "", reqHeader);
};

export const getABookAPI = (id, reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/ABook/${id}`, "", reqHeader);
};

// 🛠️ Admin Book APIs
export const getAdminAllBookAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/admin-books`, "", reqHeader);
};

export const getAdminApprovedBookAPI = (reqBody, reqHeader) => {
  return commonAPI('PUT', `${serverURL}/api/admin-approvedBooks`, reqBody, reqHeader);
};

// 👥 Admin User APIs
export const getAllUsersAdminAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/admin-allUsers`, "", reqHeader);
};

// 💼 Admin Job APIs
export const uploadJobAPI = (reqBody, reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/admin-addJobs`, reqBody, reqHeader);
};

export const getAllJobAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/admin-allJobs`, "", reqHeader);
};

export const deleteJobAPI = (id,reqHeader) => {
  return commonAPI('DELETE', `${serverURL}/api/admin-deleteJobs/${id}`,"", {});
};

export const UpdateAdminAPI = (reqBody, reqHeader) => {
  return commonAPI('PUT', `${serverURL}/api/updateAdmin`, reqBody, reqHeader);
};

export const getAdminDetailsAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/admin-Details`, "", reqHeader);
};

export const makePaymentAPI = (reqBody,reqHeader) => {
  return commonAPI('PUT', `${serverURL}/api/makepayment`, reqBody, reqHeader);
};