import React from "react";

function Child(props) {
  return (
    <div className="card">
      <h3>Name: {props.name}</h3>
      <p>Email: {props.email}</p>
      <p>Role: {props.role}</p>
    </div>
  );
}

export default Child;