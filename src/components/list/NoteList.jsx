import { useNotes } from "../../hooks/useNote.hook";
import NoteCard from "../cards/NoteCard";

const note = {
  id: "42d7e12c-1e63-4fc6-a1a8-9779fd7f735d",
  userId: "8f8da2a4-2dd1-4c3c-80cb-0cc371c43ec1",
  title: "Meeting notes",
  content: "Discussed the new API design with the team.",
  createdAt: "2026-05-25T14:30:00.000Z",
  updatedAt: "2026-05-25T14:30:00.000Z",
};

export default function NoteList() {
  const { data: notes, isLoading, isError, error } = useNotes();
  console.log("notes", notes);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Load error :(error.message);</div>;
  if (notes.length === 0) return <div>ยังไม่มี note</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {notes.map((note) => (
        <NoteCard key={Node.id} {...note} />
      ))}
    </div>
  );
}
