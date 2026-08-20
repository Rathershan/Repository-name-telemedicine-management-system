import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/ucfm-telemedicine/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;