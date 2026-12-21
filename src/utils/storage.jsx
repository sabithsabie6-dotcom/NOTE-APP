export function getNotes() {
  const data = localStorage.getItem("notes");

  return data ? JSON.parse(data) : [];
}

export function saveNotes(notes) {
  localStorage.setItem("notes", JSON.stringify(notes));
}