import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const Change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const Submit = () => {
    setSubmitted(true);
  };

  const Clear = () => {
    setForm({ name: "", email: "", age: "" });
    setSubmitted(false);
  };

  return (
    <div>
      {!submitted ? (
        <div>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={Change}
          /> <br></br>
            <br></br>

          <input
              type = "email"
            name="email"
            placeholder="@email.com"
            onChange={Change}
          />
            <br></br>
            <br></br>

          <input
              type = "password"
            name="password"
            placeholder="password"
            onChange={Change}
          /><br></br>
            <br></br>

          <button onClick={Submit}>Register</button>
            <br></br>
            <br></br>
        </div>
      ) : (
        <div>
          <h3>Entered Details</h3>
          <p>Name: {form.name}</p>
          <p>Email: {form.email}</p>
          <p>Age: {form.age}</p>

          <button onClick={Clear}>Clear </button>
        </div>
      )}
    </div>
  );
}