import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL

export const getUsers = async () => {
  return axios.get(`${API_URL}/user`)
}

export const createUser = async (data) => {
  return axios.post(`${API_URL}/user/register`, data)
}

export const loginUser = async (data) => {
  return axios.post(`${API_URL}/user/login`, data)
}

export const updateUser = async (id, data) => {
  return axios.put(`${API_URL}/user/update/${id}`, data)
}

export const deleteUser = async (id) => {
  return axios.delete(`${API_URL}/users/delete/${id}`)
}