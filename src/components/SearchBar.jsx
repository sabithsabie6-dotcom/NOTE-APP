import { useEffect, useState } from "react";

function SearchBar({ search, setSearch }) {

  const [value, setValue] = useState(search);

  useEffect(function () {

    const timer = setTimeout(function () {

      setSearch(value);

    }, 500);

    return function () {
      clearTimeout(timer);
    };

  }, [value, setSearch]);


  return (

    <input

      type="text"

      placeholder="🔍 Search your notes..."

      value={value}

      onChange={function (e) {
        setValue(e.target.value);
      }}

      className="w-full sm:w-80 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400"

    />

  );

}

export default SearchBar;