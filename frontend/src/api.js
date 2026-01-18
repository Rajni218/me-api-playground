import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // later prod URL se replace
});

export default API;
