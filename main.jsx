import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
const empty = { title: "", body: "" };
function App() {
  const [notes, setNotes] = useState(() =>
    JSON.parse(localStorage.getItem("leaf-notes-v1") || "[]"),
  );
  const [draft, setDraft] = useState(empty),
    [query, search] = useState("");
  const title = useRef(null);
  useEffect(() => {
    localStorage.setItem("leaf-notes-v1", JSON.stringify(notes));
  }, [notes]);
  function save(e) {
    e.preventDefault();
    if (!draft.title.trim() || !draft.body.trim()) return;
    setNotes([
      { ...draft, id: draft.id || crypto.randomUUID() },
      ...notes.filter((n) => n.id !== draft.id),
    ]);
    setDraft(empty);
    search("");
  }
  const shown = notes.filter((n) =>
    (n.title + " " + n.body).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <header>
        <b>❧ Leaf Notes</b>
        <input
          type="search"
          aria-label="Search notes"
          placeholder="Search titles and text"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </header>
      <main>
        <form onSubmit={save}>
          <h2>{draft.id ? "Edit note" : "New note"}</h2>
          <input
            ref={title}
            required
            aria-label="Title"
            placeholder="Title"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
          <textarea
            required
            rows="7"
            aria-label="Note text"
            placeholder="Write something…"
            value={draft.body}
            onChange={(e) => setDraft({ ...draft, body: e.target.value })}
          />
          <button disabled={!draft.title.trim() || !draft.body.trim()}>
            Save note
          </button>
          {draft.id && (
            <button
              className="quiet"
              type="button"
              onClick={() => setDraft(empty)}
            >
              Cancel
            </button>
          )}
        </form>
        <div>
          <h1>Notebook</h1>
          <small>
            {shown.length} {shown.length === 1 ? "note" : "notes"}
          </small>
          <div className="grid">
            {!shown.length && (
              <p>
                {notes.length
                  ? "No matches. Try another phrase."
                  : "Save your first note to see it here."}
              </p>
            )}
            {shown.map((n) => (
              <article key={n.id}>
                <h2>{n.title}</h2>
                <p>{n.body}</p>
                <div className="row">
                  <button
                    className="quiet"
                    onClick={() => {
                      setDraft(n);
                      title.current.focus();
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="quiet"
                    onClick={() => {
                      setNotes(notes.filter((x) => x.id !== n.id));
                      if (draft.id === n.id) setDraft(empty);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
