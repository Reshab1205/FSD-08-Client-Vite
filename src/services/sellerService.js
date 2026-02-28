import api from "../api/axios";

export const createSeller = async (data) => {
  return api.post("/seller/create-seller", data);
};

export const getAllSellers = async () => {
  return api.get("/seller/get-all-sellers");
};