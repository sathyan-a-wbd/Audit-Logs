import axios from "axios";

const API = axios.create({
  baseURL: "https://audit-logs-aan2.onrender.com/api",
});

export default API;
