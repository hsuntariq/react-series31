import React from "react";

const Conditions = () => {
  let text = "";

  return (
    <>
      <div className="text-center text-5xl">
        {text ? "Salam" : "Wa laikum salam"}
      </div>
    </>
  );
};

export default Conditions;
