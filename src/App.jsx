import React from "react";
import Child from "./Child";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Employee List</h1>

      <Child name="Govardhan" email="govardhan@gmail.com" role="Developer" />
      <Child name="Ravi" email="ravi@gmail.com" role="Tester" />
      <Child name="Sita" email="sita@gmail.com" role="HR" />
      <Child name="Arjun" email="arjun@gmail.com" role="Manager" />
      <Child name="Priya" email="priya@gmail.com" role="Designer" />
      
    </div>
  );
}

export default App;