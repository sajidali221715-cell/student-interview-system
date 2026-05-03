import { useEffect, useState } from "react";
import API from "../services/api";
import InterviewForm from "./InterviewForm";
import ResumeUpload from "./ResumeUpload";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [edit, setEdit] = useState(null);

  const fetchData = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteStudent = async (id) => {
    await API.delete(`/students/${id}`);
    fetchData();
  };

  const updateStudent = async () => {
    await API.put(`/students/${edit.id}`, edit);
    setEdit(null);
    fetchData();
  };

  return (
    <div>
      {students.map(s => (
        <div key={s.id}>
          {edit?.id === s.id ? (
            <>
              <input
                value={edit.name}
                onChange={e => setEdit({...edit, name: e.target.value})}
              />
              <button onClick={updateStudent}>Save</button>
            </>
          ) : (
            <>
              <p>{s.name} - {s.email}</p>

              <button onClick={() => setEdit(s)}>Edit</button>
              <button onClick={() => deleteStudent(s.id)}>Delete</button>

              <ResumeUpload studentId={s.id} />
              <InterviewForm studentId={s.id} />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default StudentList;