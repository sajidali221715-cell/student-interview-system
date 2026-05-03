import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <StudentForm />
      <StudentList />
    </div>
  );
}

export default Dashboard;