import axios from "axios";

const API = axios.create({
  baseURL: "https://me-api-playground-1-lwip.onrender.com/api", // later prod URL se replace
});

export default API;
