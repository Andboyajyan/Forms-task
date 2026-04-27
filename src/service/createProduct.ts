import axiosInstance from "./axiosInstance";

export const createProduct = async (data) => {
  const response = await axiosInstance.post("add", data);

  return response.data;
};
