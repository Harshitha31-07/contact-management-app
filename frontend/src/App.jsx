import { useEffect, useState } from "react";
import { getContacts, addContact, deleteContact } from "./api";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const loadContacts = async () => {
    const res = await getContacts();
    setContacts(res.data);
  };

  useEffect(() => { loadContacts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addContact(form);
    setForm({ name: "", email: "", phone: "" });
    loadContacts();
  };

  return (
    <div className="container">
      <h2>Contact Management App</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <button>Add Contact</button>
      </form>
      <ul>
        {contacts.map((c) => (
          <li key={c.id}>
            {c.name} | {c.email} | {c.phone}
            <button onClick={() => deleteContact(c.id).then(loadContacts)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
