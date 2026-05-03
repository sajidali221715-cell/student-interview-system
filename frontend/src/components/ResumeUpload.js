import API from "../services/api";

function ResumeUpload({ studentId }) {

  const upload = async (file) => {
    const formData = new FormData();
    formData.append("resume", file);

    await API.post("/upload", formData);
    alert("Uploaded");
  };

  return (
    <input type="file" onChange={(e) => upload(e.target.files[0])} />
  );
}

export default ResumeUpload;