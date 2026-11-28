import React from "react";
import Screen from "./whatsapp/Screen";
import StateBasics from "./hooks/useState/StateBasics";
import Counter from "./hooks/useState/Counter";
import Conditions from "./shortCircuits/Conditions";
import Navbar from "./hooks/useState/cheezious/Navbar";
import EffectBasics from "./hooks/useEffect/EffectBasics";
import CleanUp from "./hooks/useEffect/CleanUp";
import Api from "./apis/Api";
import Inputs from "./controlledInputs/Inputs";
import { Toaster } from "react-hot-toast";
import LoremGenerator from "./controlledInputs/LoremGenerator";
import Generator from "./colorGenerator/Generator";

const App = () => {
  return (
    <>
      {/* <Screen /> */}
      {/* <StateBasics /> */}
      {/* <Counter /> */}
      {/* <Conditions /> */}
      {/* <Navbar /> */}
      {/* <EffectBasics /> */}
      {/* <CleanUp /> */}
      {/* <Api /> */}
      {/* <Inputs /> */}
      {/* <LoremGenerator /> */}
      <Generator />
      <Toaster />
    </>
  );
};

export default App;
