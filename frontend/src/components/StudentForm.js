import { useState } from "react";
import API from "../services/api";

function StudentForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const submit = async () => {
    await API.post("/students", form);
    alert("Student Added");
  };

  return (
    <div>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Phone" onChange={e => setForm({...form, phone: e.target.value})} />
      <button onClick={submit}>Add</button>
    </div>
  );
}

export default StudentForm;