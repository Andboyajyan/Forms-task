import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://dummyjson.com/products",
  headers: {
    Accept: "application/json",
  },
  withCredentials: true,
});

export default axiosInstance;
