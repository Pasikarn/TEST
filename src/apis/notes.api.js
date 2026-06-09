import { api } from "../libs/api";

const user = { id: "b8000c11-a7fd-4078-a23c-fab7e445e3de" };

export const getNotesApi = () => {
  return api.get(`/users/${user.id}/notes`);
};
