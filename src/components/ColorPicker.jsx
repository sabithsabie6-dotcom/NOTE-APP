const colors = [
  "#00ffdd",
  "#fef3c7",
  "#00e751",
  "#006eff",
  "#ff0090",
  "#2f00ff",
  "#ff9100",
  "#ff0000"
];

function ColorPicker({ color, setColor }) {

  return (

    <div className="flex gap-3 flex-wrap my-4">

      {colors.map(function (item) {

        return (

          <button
            key={item}
            type="button"
            onClick={function () {
              setColor(item);
            }}
            style={{ backgroundColor: item }}
            className={`w-9 h-9 rounded-full border-2 ${
              color === item
                ? "border-blue-600 scale-110"
                : "border-gray-300"
            }`}
          />

        );

      })}

    </div>

  );
}

export default ColorPicker;