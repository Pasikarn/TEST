import { useQuery } from "@tanstack/react-query";
import { getNotesApi } from "../apis/notes.api";

export function useNotes() {
  return useQuery({
    queryKey: ["notes", "list"],
    queryFn: async () => {
      const res = await getNotesApi();
      return res.data.data.items;
    },
  });
}
