import axios from "axios";
const BaseUrl = "https://api.escuelajs.co/api/v1";

export const getAllCategories = async () => {
  const url = `${BaseUrl}/categories`;
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (error) {
    return error;
  }
};
