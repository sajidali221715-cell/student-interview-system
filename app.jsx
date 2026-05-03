import { useEffect, useState } from "react";
import axios from "axios";
import Chart from "./components/Chart";

const API_URL = "http://localhost:4000";

function App() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${API_URL}/students?page=${page}&search=${search}`
      );
      setStudents(res.data.data || res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, search]);

  // DELETE STUDENT
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure to delete?")) return;

    try {
      await axios.delete(`${API_URL}/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // CHART DATA
  const chartData = students.map((s) => ({
    name: s.name,
    marks: s.marks || 0,
  }));

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600">
          + Add Student
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Total Students</p>
          <h2 className="text-2xl font-bold">{students.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Interviews</p>
          <h2 className="text-2xl font-bold">--</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Performance</p>
          <h2 className="text-2xl font-bold">--</h2>
        </div>
      </div>

      {/* SEARCH */}
      <div className="flex justify-between items-center mb-4">
        <input
          className="border p-2 rounded w-1/3"
          placeholder="Search student..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* LOADING */}
      {loading && <p>Loading...</p>}

      {/* STUDENT LIST */}
      {!loading && students.length === 0 && (
        <p className="text-gray-500">No students found</p>
      )}

      {!loading &&
        students.map((s) => (
          <div
            key={s.id}
            className="bg-white p-5 rounded-xl shadow mb-4 flex justify-between items-center hover:shadow-lg transition"
          >
            <div>
              <h2 className="font-semibold text-lg">{s.name}</h2>
              <p className="text-gray-500">{s.email}</p>
              <p className="text-sm">Age: {s.age}</p>

              {s.resume && (
                <a
                  href={`${API_URL}/uploads/${s.resume}`}
                  target="_blank"
                  className="text-blue-500 text-sm"
                >
                  View Resume
                </a>
              )}
            </div>

            <div className="flex gap-2">
              <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">
                Edit
              </button>

              <button
                onClick={() => deleteStudent(s.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

      {/* PAGINATION */}
      <div className="mt-4 flex gap-2">
        <button
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Prev
        </button>

        <button
          className="px-3 py-1 bg-gray-300 rounded"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>

      {/* CHART */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Performance Chart</h2>
        <Chart data={chartData} />
      </div>

    </div>
  );
}

export default App;
function App() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  // 👇 YAHAN ADD KARO
  const addStudent = async () => {
    await axios.post("http://localhost:4000/students", {
      name: "Test",
      email: "test@gmail.com",
      age: 20,
    });

    fetchStudents();
  };