import React, { useState } from "react";
import toast from "react-hot-toast";
import SingleItem from "./SingleItem";

const Inputs = () => {
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [data, setData] = useState([]);

  const removeData = (clickID) => {
    let newData = data.filter((item, index) => {
      return item.id != clickID;
    });
    setData(newData);
  };

  const handleInput = (e) => {
    e.preventDefault();
    if (!name) {
      setError(true);
      setSuccess(false);
      toast.error("Please enter a value");
    } else {
      setSuccess(true);
      setError(false);
      toast.success("Value Added");
      setName("");

      setData([...data, { name, id: Date.now() }]);
    }

    setTimeout(() => {
      setSuccess(false);
      setError(false);
    }, 3000);
  };

  return (
    <>
      <div className="w-1/2 mx-auto p-5 rounded-md shadow-2xl shadow-gray-500">
        <form>
          <lable className="text-gray-500 font-semibold text-sm">Name</lable>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter name..."
            className="w-full p-2 rounded-md border border-gray-400 outline-0"
          />
          {error && (
            <p className="text-red-500  text-sm-font-semibold">
              Please enter a value
            </p>
          )}
          {success && (
            <p className="text-green-500  text-sm-font-semibold">
              Value added successfully
            </p>
          )}
          <button
            onClick={handleInput}
            className="w-full my-3 text-white hover:bg-gray-900 active:scale-95 bg-gray-800 p-2 rounded-md"
          >
            Add
          </button>
        </form>
      </div>

      <div className="grid gap-4 container mx-auto grid-cols-4">
        {data.map((item, index) => {
          return <SingleItem removeData={removeData} key={index} {...item} />;
        })}
      </div>
    </>
  );
};

export default Inputs;
