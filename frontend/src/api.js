import axios from "axios";

const API = axios.create({
  baseURL: "https://task-manager-8eml.onrender.com/api/tasks",
});

export default API;