import NoteCard from "./NoteCard";

function NoteList({
  notes,
  onEdit,
  onDelete,
  onArchive,
  onPin,
  selectedNotes,
  onSelect,
  onDeleteSelected,
  loading
}) {

  if (loading) {

    return (

      <div className="text-center py-20">

        <p className="text-gray-500 text-lg">
          Loading notes...
        </p>

      </div>

    );

  }


  if (notes.length === 0) {

    return (

      <div className="text-center py-20">

        <div className="text-5xl mb-4">
          📝
        </div>

        <h2 className="text-xl font-bold text-gray-600">
          No notes found
        </h2>

        <p className="text-gray-400 mt-2">
          Your notes will appear here.
        </p>

      </div>

    );

  }


  return (

    <div>

      {/* BULK DELETE */}

      {selectedNotes.length > 0 && (

        <div className="flex items-center gap-4 mb-5">

          <p>
            {selectedNotes.length} selected
          </p>

          <button
            onClick={onDeleteSelected}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete Selected
          </button>

        </div>

      )}


      {/* NOTES GRID */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

        {notes.map(function (note) {

          return (

            <NoteCard

              key={note.id}

              note={note}

              onEdit={function () {
                onEdit(note);
              }}

              onDelete={function () {
                onDelete(note.id);
              }}

              onArchive={function () {
                onArchive(note.id);
              }}

              onPin={function () {
                onPin(note.id);
              }}

              selected={selectedNotes.includes(note.id)}

              onSelect={function () {
                onSelect(note.id);
              }}

            />

          );

        })}

      </div>

    </div>

  );

}

export default NoteList;