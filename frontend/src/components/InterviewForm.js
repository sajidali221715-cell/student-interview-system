import { useState } from "react";
import API from "../services/api";

function InterviewForm({ studentId }) {
  const [data, setData] = useState({
    date: "",
    marks: "",
    feedback: "",
  });

  const submit = async () => {
    await API.post("/interview", {
      ...data,
      studentId,
      marks: Number(data.marks),
    });

    alert("Interview Added");
  };

  return (
    <div>
      <input type="date" onChange={e => setData({...data, date: e.target.value})} />
      <input placeholder="Marks" onChange={e => setData({...data, marks: e.target.value})} />
      <input placeholder="Feedback" onChange={e => setData({...data, feedback: e.target.value})} />

      <button onClick={submit}>Add Interview</button>
    </div>
  );
}

export default InterviewForm;