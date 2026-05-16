import React from "react";
import ReactDOM from "react-dom/client";

// JSX - HTML/XML like syntax
// JSX (transpiled before it reaches the JS Engine) - Parcel - Babel
// JSX => REact.createElement => ReactElement - JS object => HTMLElement(render)

// React Element
const heading = <h1 className="head">Namaste React using JSX</h1>;
console.log(heading);

// React Component
// Class based component - OLD
// functional component - NEW

const HeadingComponent = () => {
  return <h1>This is my functional component</h1>;
};

const HeadingComponent2 = () => (
  <div className="container">
    {heading}
    <h1 className="heading">Namste react functional component</h1>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent2 />);
