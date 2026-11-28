import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";

const SingleItem = ({ name, id, removeData }) => {
  const [updatedValue, setUpdatedValue] = useState(name);
  const [show, setShow] = useState(false);
  return (
    <div className="">
      <div className="p-4 shadow-lg flex justify-between items-center">
        {name}
        <div className="flex gap-1">
          <FaTrash
            onClick={() => removeData(id)}
            className="text-red-500 cursor-pointer hover:scale-110 active:scale-95"
          />
          <FaPencil
            onClick={() => setShow(!show)}
            className="text-blue-500 cursor-pointer hover:scale-110 active:scale-95"
          />
        </div>
      </div>
    
    </div>
  );
};

export default SingleItem;
