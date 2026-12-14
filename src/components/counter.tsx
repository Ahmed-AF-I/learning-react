import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [isVisible, setVisible] = useState(true);
  let counterViewerSubStyle = "count-viewer-sub-style-zero";

  if (count > 0) {
    counterViewerSubStyle = "count-viewer-sub-style-positive"
  } else if (count < 0){
    counterViewerSubStyle = "count-viewer-sub-style-negitive"
  }
  return (
    <main className="conunter-main-style">
      {isVisible && (
        <section className={`count-viewer-main-style ${counterViewerSubStyle} `}>
          {isVisible && <p>Count: {count}</p>}
        </section>
      )}

      <section className="flex justify-between p-6">
        <button
          className="bg-blue-700 text-white rounded-2xl py-2 px-6"
          onClick={() => {
            setCount(count + 1);
          }}
        >
          Increase
        </button>

        <button
          className="bg-rose-200 text-rose-700 rounded-2xl py-2 px-6"
          onClick={() => {
            setCount(count - 1);
          }}
        >
          Decrease
        </button>

        <button
          className="bg-blue-200 text-gray-800 rounded-2xl py-2 px-6"
          onClick={() => {
            setVisible(!isVisible);
          }}
        >
          {isVisible === true ? "Hide" : "Show"}
        </button>
      </section>
    </main>
  );
};

export default Counter;
