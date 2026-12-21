import { useEffect, useState } from "react";

import Header from "./components/Header";

import NoteForm from "./components/NoteForm";

import NoteList from "./components/NoteList";

import SearchBar from "./components/SearchBar";

import { getNotes, saveNotes } from "./utils/storage";


function App() {

  // STATES

  const [notes, setNotes] = useState(getNotes);

  const [editingNote, setEditingNote] = useState(null);

  const [search, setSearch] = useState("");

  const [showArchived, setShowArchived] = useState(false);

  const [sort, setSort] = useState("newest");

  const [selectedNotes, setSelectedNotes] = useState([]);

  const [loading, setLoading] = useState(true);


  // SAVE LOCAL STORAGE

  useEffect(function () {

    saveNotes(notes);

  }, [notes]);


  // LOADING

  useEffect(function () {

    const timer = setTimeout(function () {

      setLoading(false);

    }, 500);

    return function () {
      clearTimeout(timer);
    };

  }, []);


  // CREATE AND UPDATE

  function handleSave(noteData) {

    // DUPLICATE VALIDATION

    const duplicate = notes.some(function (note) {

      return (

        note.id !== (editingNote ? editingNote.id : null) &&

        note.title.toLowerCase() === noteData.title.toLowerCase() &&

        note.content.toLowerCase() === noteData.content.toLowerCase()

      );

    });


    if (duplicate) {

      alert("This note already exists!");

      return;

    }


    // UPDATE

    if (editingNote) {

      setNotes(function (previous) {

        return previous.map(function (note) {

          if (note.id === editingNote.id) {

            return {

              ...note,

              ...noteData,

              updatedAt: new Date().toISOString()

            };

          }

          return note;

        });

      });

      setEditingNote(null);

    }


    // CREATE

    else {

      const newNote = {

        ...noteData,

        id: Date.now().toString(),

        pinned: false,

        archived: false,

        createdAt: new Date().toISOString(),

        updatedAt: new Date().toISOString()

      };


      setNotes(function (previous) {

        return [newNote, ...previous];

      });

    }

  }


  // DELETE

  function deleteNote(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }


    setNotes(function (previous) {

      return previous.filter(function (note) {

        return note.id !== id;

      });

    });

  }


  // ARCHIVE

  function archiveNote(id) {

    setNotes(function (previous) {

      return previous.map(function (note) {

        if (note.id === id) {

          return {

            ...note,

            archived: !note.archived,

            updatedAt: new Date().toISOString()

          };

        }

        return note;

      });

    });

  }


  // PIN

  function pinNote(id) {

    setNotes(function (previous) {

      return previous.map(function (note) {

        if (note.id === id) {

          return {

            ...note,

            pinned: !note.pinned

          };

        }

        return note;

      });

    });

  }


  // SELECT NOTES

  function toggleSelect(id) {

    setSelectedNotes(function (previous) {

      if (previous.includes(id)) {

        return previous.filter(function (item) {

          return item !== id;

        });

      }

      return [...previous, id];

    });

  }


  // BULK DELETE

  function deleteSelected() {

    const confirmDelete = window.confirm(
      "Delete selected notes?"
    );

    if (!confirmDelete) {
      return;
    }


    setNotes(function (previous) {

      return previous.filter(function (note) {

        return !selectedNotes.includes(note.id);

      });

    });

    setSelectedNotes([]);

  }


  // SEARCH AND FILTER

  let filteredNotes = notes.filter(function (note) {

    const searchText = search.toLowerCase();

    const matchesSearch =

      note.title.toLowerCase().includes(searchText) ||

      note.content.toLowerCase().includes(searchText) ||

      note.tags.some(function (tag) {

        return tag.toLowerCase().includes(searchText);

      });


    const matchesArchive = note.archived === showArchived;


    return matchesSearch && matchesArchive;

  });


  // SORT

  filteredNotes.sort(function (a, b) {

    // Pinned notes first

    if (a.pinned !== b.pinned) {

      return Number(b.pinned) - Number(a.pinned);

    }


    if (sort === "newest") {

      return new Date(b.updatedAt) - new Date(a.updatedAt);

    }


    if (sort === "oldest") {

      return new Date(a.createdAt) - new Date(b.createdAt);

    }


    if (sort === "title") {

      return a.title.localeCompare(b.title);

    }


    if (sort === "color") {

      return a.color.localeCompare(b.color);

    }

    return 0;

  });


  // UI

  return (

    <div className="min-h-screen">


      {/* HEADER */}

      <Header

        showArchived={showArchived}

        setShowArchived={function (value) {

          setShowArchived(value);

          setSelectedNotes([]);

          setEditingNote(null);

        }}

      />


      <main className="max-w-7xl mx-auto p-5">


        {/* SEARCH */}

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

          <SearchBar

            search={search}

            setSearch={setSearch}

          />


          {/* SORT */}

          <select

            value={sort}

            onChange={function (e) {

              setSort(e.target.value);

            }}

            className="border bg-white p-3 rounded-lg"

          >

            <option value="newest">Newest First</option>

            <option value="oldest">Oldest First</option>

            <option value="title">Sort by Title</option>

            <option value="color">Sort by Color</option>

          </select>

        </div>


        {/* NOTE FORM */}

        {!showArchived && (

          <NoteForm

            onSave={handleSave}

            editingNote={editingNote}

            onCancel={function () {

              setEditingNote(null);

            }}

          />

        )}


        {/* NOTES LIST */}

        <NoteList

          notes={filteredNotes}

          loading={loading}

          selectedNotes={selectedNotes}

          onEdit={function (note) {

            setEditingNote(note);

            window.scrollTo({

              top: 0,

              behavior: "smooth"

            });

          }}

          onDelete={deleteNote}

          onArchive={archiveNote}

          onPin={pinNote}

          onSelect={toggleSelect}

          onDeleteSelected={deleteSelected}

        />


      </main>


      {/* FOOTER */}

      <footer className="text-center text-gray-400 py-6">

        Notes App | React + Tailwind CSS

      </footer>


    </div>

  );

}

export default App;