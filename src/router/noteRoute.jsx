import { Outlet } from "react-router";
import CreateNotePage from "../pages/CreateNotePage";
import EditNotePage from "../pages/EditNotePage";
import NoteListPage from "../pages/NoteListPage";

export const noteRoute = {
  path: "notes",
  element: <Outlet />,
  children: [
    { index: true, element: <NoteListPage /> },
    { path: "new", element: <CreateNotePage /> },
    { path: "noteId/edit", element: <EditNotePage /> },
  ],
};
