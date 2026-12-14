import { useState } from "react";

const NamePreview = () => {
  const [name, setName] = useState("");

  return (
    <main className="box-basic-style">
      <p className="text-xl font-bold">Name Preview</p>
      <label htmlFor="user-name" className="text-xs">
        Username
      </label>
      <div className="hover:border-2 border-sky-500 rounded-md shadow-2xl pl-4">
        <input
          type="text"
          id="user-name"
          value={name}
          placeholder="Enter your name"
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md"
        />
      </div>
      
      <p className="bg-blue-100 rounded-md flex justify-center items-center text-xl text-blue-700 font-bold py-2">Hello, {name}</p>
      <button
        className="flex justify-center items-center bg-blue-800 rounded-md text-white text-xs font-bold py-2"
        onClick={() => {
          setName("");
        }}
      >
        Clear
      </button>
    </main>
  );
};

export default NamePreview;
