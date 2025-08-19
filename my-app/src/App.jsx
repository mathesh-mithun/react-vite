import { useState } from "react";
import "./App.css";

function App() {
  const [profiles, setProfiles] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", bio: "", image: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProfile = () => {
    if (!form.name || !form.role || !form.bio || !form.image) return;
    setProfiles([...profiles, { ...form, id: Date.now() }]);
    setForm({ name: "", role: "", bio: "", image: "" });
  };

  const deleteProfile = (id) => {
    setProfiles(profiles.filter((profile) => profile.id !== id));
  };

  return (
    <div className="app">
      <h1>🌟 Profile Manager</h1>
      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
        />
        <input
          type="text"
          name="bio"
          placeholder="Bio"
          value={form.bio}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />
        <button onClick={addProfile}>➕ Add Profile</button>
      </div>

      <div className="cards">
        {profiles.map((profile) => (
          <div className="card" key={profile.id}>
            <img src={profile.image} alt={profile.name} />
            <h2>{profile.name}</h2>
            <h4>{profile.role}</h4>
            <p>{profile.bio}</p>
            <button className="delete-btn" onClick={() => deleteProfile(profile.id)}>
              ❌ Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
