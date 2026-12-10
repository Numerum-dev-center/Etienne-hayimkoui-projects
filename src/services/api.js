import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000"
});

export const getNotes = () => api.get("/notes");
export const addNote = (note) => api.post("/notes", note);
export default api;