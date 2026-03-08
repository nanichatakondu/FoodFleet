
import axios from "axios";

const API = "http://localhost:8080/api";

export const registerUser = (data) => {
 return axios.post(API + "/user/register", data);
};

export const loginUser = (data) => {
 return axios.post(API + "/user/login", data);
};
