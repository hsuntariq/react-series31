import React, { useEffect, useState } from "react";
import axios from "axios";
import SingleUser from "./SingleUser";
const Api = () => {
  const [users, setUsers] = useState([]);

  const url = "https://api.github.com/users";

  const getData = async () => {
    const response = await axios.get(url);
    setUsers(response.data);
    console.log(response.data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className="container grid mx-auto gap-4 xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
        {users?.map((item, index) => {
          return <SingleUser {...item} />;
        })}
      </div>
    </>
  );
};

export default Api;
