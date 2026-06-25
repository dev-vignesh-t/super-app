import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  return (
    <div className="flex h-full flex-col rounded-xl bg-amber-300 p-5 text-black">
      <h3 className="mb-2 text-lg font-bold">All notes</h3>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)} // persists to localStorage on every change
        placeholder="Jot down a quick memo…"
        className="min-h-[100px] flex-1 resize-none rounded-md bg-amber-200/60 p-2 text-sm outline-none placeholder-amber-700"
      />
      {notes && (
        <button
          onClick={() => setNotes("")}
          className="mt-2 self-end text-xs font-semibold text-amber-800 hover:underline"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default NotesWidget;
