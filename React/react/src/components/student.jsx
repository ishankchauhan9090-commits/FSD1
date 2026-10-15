import React from "react";

const Student = (props) => {
  return (
    <div
      style={{
        border: "2px solid red",
        height: "300px",
        width: "300px",
      }}
    >
      <h3>RECORD</h3>
      <h3>Name: {props.name}</h3>

      <img
        src="https://i.pinimg.com/236x/61/fb/2d/61fb2d6b1c55e8d571c7946159f60a1e.jpg"
        alt="student"
        height="100px"
        width="100px"
      />

      <h3>Roll No: {props.rollno}</h3>
      <h3>Class: {props.class}</h3>
    </div>
  );
};

export default Student;