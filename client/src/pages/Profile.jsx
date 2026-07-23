import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/profile.css";

function Profile() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    avatar: ""
  });

  const [selectedFile, setSelectedFile] = useState(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  // Load Profile
  useEffect(() => {

    const fetchProfile = async () => {

      try {

    

        const res = await API.get("/auth/profile");

        setUser(res.data);

        setPreview(res.data.avatar);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProfile();

  }, []);

  // Input Change
  const handleChange = (e) => {

    setUser({
      ...user,
      [e.target.name]: e.target.value
    });

  };

  // Update Profile
  const handleUpdate = async () => {

    try {

      const res = await API.put("/auth/profile", {
  name: user.name,
  email: user.email
});
      setUser(res.data.user);
setPreview(res.data.user.avatar);

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Update Failed"

      );

    }

  };

  // Choose Image
  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);

    setPreview(

      URL.createObjectURL(file)

    );

  };

  // Upload Avatar
  const handleUpload = async () => {

    if (!selectedFile) {

      alert("Choose an image first");

      return;

    }

    try {

      setLoading(true);


      const formData = new FormData();

      formData.append(

        "avatar",

        selectedFile

      );

      const res = await API.put(
  "/auth/upload-avatar",
  formData
);
      alert(res.data.message);
const updatedUser = res.data.user;

setUser(res.data.user);
setPreview(res.data.avatar);

localStorage.setItem(
  "user",
  JSON.stringify(res.data.user)
);

alert(res.data.message);

localStorage.setItem(
  "user",
  JSON.stringify(updatedUser)
);
      
    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Upload Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="profile-container">

      <div className="profile-card">

        <h1>👤 My Profile</h1>

        <div className="avatar-section">

         <img
  src={preview || "/avatar.jpg"}
  alt="Avatar"
  className="avatar"
  onError={(e) => {
    e.target.src = "/avatar.jpg";
  }}
/>
          <input

            type="file"

            accept="image/*"

            onChange={handleFileChange}

          />

          <button

            onClick={handleUpload}

            disabled={loading}

          >

            {

              loading

              ? "Uploading..."

              : "Upload Photo"

            }

          </button>

        </div>

        <div className="profile-form">

          <label>Name</label>

          
          <input
  type="text"
  name="name"
  value={user.name || ""}
  onChange={handleChange}
/>

          <label>Email</label>

          <input

            type="email"

            name="email"

            value={user.email || ""}

            onChange={handleChange}

          />

          <button

            onClick={handleUpdate}

          >

            Save Changes

          </button>

          <button

            className="back-btn"

            onClick={() => navigate("/dashboard")}

          >

            Back to Dashboard

          </button>

        </div>

      </div>

    </div>

  );

}

export default Profile;