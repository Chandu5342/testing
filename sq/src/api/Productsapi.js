import axios from 'axios'

const API=axios.create({
    baseURL: "http://localhost:5000",
})

export const fetchProducts = async (category, params = {}) => {
  const res = await API.get(`/${category}/products`, { params });
  return res.data;
};

export const fetchSingleProduct = async (category, uid) => {
  const res = await API.get(`/${category}/products/${uid}`);
  return res.data;
};