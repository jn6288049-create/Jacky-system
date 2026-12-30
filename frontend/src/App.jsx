import { useState, useEffect } from 'react';
import './App.css';

const API = 'http://localhost:5000/api/staff';

function App() {
  const [staff, setStaff] = useState([]);
  const [form, setForm] = useState({
    full_name: '', role: '', department: '', email: '', phone: ''
  });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  // Load staff
  const loadStaff = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setStaff(data);
  };

  useEffect(() => { loadStaff(); }, []);

  // Handle form changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update staff
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/${editId}` : API;

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setMessage(editId ? 'Staff member updated!' : 'Staff member added!');
      setForm({ full_name: '', role: '', department: '', email: '', phone: '' });
      setEditId(null);
      loadStaff();
    } else {
      setMessage('Something went wrong. Check if the email already exists.');
    }
  };

  // Edit staff
  const handleEdit = (member) => {
    setForm({
      full_name: member.full_name,
      role: member.role || '',
      department: member.department || '',
      email: member.email || '',
      phone: member.phone || '',
    });
    setEditId(member.id);
    setMessage('');
  };

  // Delete staff
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this staff member?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    setMessage('Staff member deleted.');
    loadStaff();
  };

  return (
    <div className="app">
      <h1>Jacky System — Staff Records</h1>

      {message && <p className="message">{message}</p>}

      <form className="staff-form" onSubmit={handleSubmit}>
        <input name="full_name" placeholder="Full name" value={form.full_name} onChange={handleChange} required />
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && (
          <button
            type="button"
            className="cancel"
            onClick={() => {
              setEditId(null);
              setForm({ full_name: '', role: '', department: '', email: '', phone: '' });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <table className="staff-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Role</th>
            <th>Department</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.full_name}</td>
              <td>{s.role}</td>
              <td>{s.department}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>
                <button className="edit" onClick={() => handleEdit(s)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {staff.length === 0 && <p className="empty">No staff records found.</p>}
    </div>
  );
}

export default App;