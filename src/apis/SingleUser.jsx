import React from "react";

const SingleUser = ({ avatar_url, login, url }) => {
  return (
    <div className="p-4 rounded-md shadow-xl shadow-gray-400">
      <img src={avatar_url} className="w-full" alt="" />
      <h2 className="text-xl">{login}</h2>
      <a
        href={url}
        target="_blank"
        className="text-blue-500 font-semibold text-sm"
      >
        Visit Profile
      </a>
    </div>
  );
};

export default SingleUser;
