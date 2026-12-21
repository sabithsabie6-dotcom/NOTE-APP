function Header({ showArchived, setShowArchived }) {

  return (

    <header className="bg-white shadow-sm p-5">

      <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-4">

        <h1 className="text-2xl font-bold text-blue-600">
          📝 My Notes
        </h1>

        <div className="flex gap-3">

          <button
            onClick={function () {
              setShowArchived(false);
            }}
            className={`px-4 py-2 rounded-lg ${
              !showArchived
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            Notes
          </button>

          <button
            onClick={function () {
              setShowArchived(true);
            }}
            className={`px-4 py-2 rounded-lg ${
              showArchived
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >
            Archive
          </button>

        </div>

      </div>

    </header>

  );
}

export default Header;