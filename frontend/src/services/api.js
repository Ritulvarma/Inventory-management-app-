import axios from "axios";

// ✅ Create a reusable axios instance for backend calls
const API = axios.create({
  baseURL: "http://localhost:5000/api", // make sure backend runs on this port
});

export default API; // 👈 this line fixes your current error
