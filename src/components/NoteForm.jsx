import { useEffect, useState } from "react";

import ColorPicker from "./ColorPicker";

function NoteForm({ onSave, editingNote, onCancel }) {

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [color, setColor] = useState("#ffffff");

  const [tags, setTags] = useState("");


  useEffect(function () {

    if (editingNote) {

      setTitle(editingNote.title);
      setContent(editingNote.content);
      setColor(editingNote.color);
      setTags(editingNote.tags.join(", "));

    } else {

      setTitle("");
      setContent("");
      setColor("#ffffff");
      setTags("");

    }

  }, [editingNote]);


  function formatText(type) {

    const textarea = document.getElementById("noteContent");

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selected = content.substring(start, end);

    if (!selected) {
      return;
    }

    let formatted = selected;

    if (type === "bold") {
      formatted = `**${selected}**`;
    }

    if (type === "italic") {
      formatted = `_${selected}_`;
    }

    if (type === "list") {

      formatted = selected
        .split("\n")
        .map(function (item) {
          return "• " + item;
        })
        .join("\n");

    }

    const updated =
      content.substring(0, start) +
      formatted +
      content.substring(end);

    setContent(updated);

  }


  function handleSubmit(e) {

    e.preventDefault();

    if (!content.trim()) {
      alert("Content cannot be empty!");
      return;
    }

    if (title.length > 100) {
      alert("Title maximum 100 characters!");
      return;
    }

    if (content.length > 5000) {
      alert("Content maximum 5000 characters!");
      return;
    }

    if (tags.length > 200) {
      alert("Tags maximum 200 characters!");
      return;
    }

    const noteData = {

      title: title.trim(),

      content: content.trim(),

      color: color,

      tags: tags
        .split(",")
        .map(function (tag) {
          return tag.trim();
        })
        .filter(Boolean)
        .slice(0, 10)

    };

    onSave(noteData);

  }


  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl shadow-sm border mb-8"
    >

      <h2 className="text-xl font-bold mb-4">

        {editingNote ? "Edit Note" : "Create Note"}

      </h2>


      {/* TITLE */}

      <input
        type="text"
        placeholder="Title (optional)"
        value={title}
        maxLength={100}
        onChange={function (e) {
          setTitle(e.target.value);
        }}
        className="w-full p-3 border rounded-lg mb-2 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <p className="text-xs text-gray-400 mb-4">
        {title.length}/100
      </p>


      {/* FORMATTING */}

      <div className="flex gap-2 mb-3">

        <button
          type="button"
          onClick={function () {
            formatText("bold");
          }}
          className="bg-gray-200 px-4 py-2 rounded font-bold"
        >
          B
        </button>

        <button
          type="button"
          onClick={function () {
            formatText("italic");
          }}
          className="bg-gray-200 px-4 py-2 rounded italic"
        >
          I
        </button>

        <button
          type="button"
          onClick={function () {
            formatText("list");
          }}
          className="bg-gray-200 px-4 py-2 rounded"
        >
          List
        </button>

      </div>


      {/* CONTENT */}

      <textarea
        id="noteContent"
        placeholder="Write your note..."
        value={content}
        maxLength={5000}
        onChange={function (e) {
          setContent(e.target.value);
        }}
        className="w-full h-36 p-3 border rounded-lg mb-2 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <p className="text-xs text-gray-400 mb-4">
        {content.length}/5000
      </p>


      {/* TAGS */}

      <input
        type="text"
        placeholder="Tags (React, JavaScript, Personal...)"
        value={tags}
        maxLength={200}
        onChange={function (e) {
          setTags(e.target.value);
        }}
        className="w-full p-3 border rounded-lg mb-4"
      />


      {/* COLOR */}

      <h3 className="font-semibold">
        Choose Color
      </h3>

      <ColorPicker
        color={color}
        setColor={setColor}
      />


      {/* BUTTONS */}

      <div className="flex gap-3 mt-5">

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          {editingNote ? "Update Note" : "Add Note"}
        </button>

        {editingNote && (

          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 px-6 py-2 rounded-lg"
          >
            Cancel
          </button>

        )}

      </div>

    </form>

  );

}

export default NoteForm;