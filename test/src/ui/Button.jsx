import React from "react";

const Button = ({ text = "click me", click }) => {
  return (
    <button
      onClick={click}
      className="hover:cursor-pointer bg-black text-white rounded-md py-2 px-4"
    >
      {text}
    </button>
  );
};

export default Button;
