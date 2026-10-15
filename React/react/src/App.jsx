import React from "react";
import Student from "./components/student";

const App = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
      }}
    >
      <Student
        name="Ishank"
        rollno="87"
        class="B1"
      />

      <Student
        name="Deepak"
        rollno="88"
        class="B1"
      />

      <Student
        name="Pankaj"
        rollno="89"
        class="B1"
      />
    </div>
  );
};

export default App;