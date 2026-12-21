function NoteCard({
  note,
  onEdit,
  onDelete,
  onArchive,
  onPin,
  selected,
  onSelect
}) {

  return (

    <div
      style={{ backgroundColor: note.color }}
      className="rounded-xl p-5 border shadow-sm hover:shadow-lg transition"
    >

      {/* TOP */}

      <div className="flex justify-between mb-4">

        <input
          type="checkbox"
          checked={selected}
          onChange={onSelect}
        />

        <button onClick={onPin}>
          {note.pinned ? "📌" : "📍"}
        </button>

      </div>


      {/* TITLE */}

      <h2 className="font-bold text-xl mb-3 break-words">

        {note.title || "Untitled"}

      </h2>


      {/* CONTENT */}

      <p className="text-gray-700 whitespace-pre-wrap break-words">

        {note.content.split(/(\*\*.*?\*\*|_.*?_)/g).map(
          function (part, index) {

            if (part.startsWith("**") && part.endsWith("**")) {

              return (
                <strong key={index}>
                  {part.slice(2, -2)}
                </strong>
              );

            }

            if (part.startsWith("_") && part.endsWith("_")) {

              return (
                <em key={index}>
                  {part.slice(1, -1)}
                </em>
              );

            }

            return part;

          }
        )}

      </p>


      {/* TAGS */}

      <div className="flex flex-wrap gap-2 mt-4">

        {note.tags.map(function (tag, index) {

          return (

            <span
              key={index}
              className="bg-white/70 px-2 py-1 rounded-full text-xs"
            >
              #{tag}
            </span>

          );

        })}

      </div>


      {/* DATE */}

      <div className="text-xs text-gray-500 mt-4">

        <p>
          Created: {new Date(note.createdAt).toLocaleDateString()}
        </p>

        <p>
          Updated: {new Date(note.updatedAt).toLocaleDateString()}
        </p>

      </div>


      {/* ACTIONS */}

      <div className="flex gap-4 mt-5 border-t pt-3 flex-wrap">

        <button
          onClick={onEdit}
          className="text-blue-600 font-semibold"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="text-red-600 font-semibold"
        >
          Delete
        </button>

        <button
          onClick={onArchive}
          className="text-gray-700 font-semibold"
        >
          {note.archived ? "Unarchive" : "Archive"}
        </button>

      </div>

    </div>

  );

}

export default NoteCard;