import axios from "axios";
const BaseUrl = "https://api.escuelajs.co/api/v1";

export const getAllProducts = async () => {
  const url = `${BaseUrl}/products`;
  try {
    const res = await axios.get(url);
    console.log("products data", res.data);
    return res.data;
  } catch (error) {
    return error;
  }
};
