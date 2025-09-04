import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import './form.css';

export default function Register() {
  const [form, setForm] = useState({
    userName: '',
    password: '',
    dob: '',
    aadhar: '',
    phn: '',
    address: '',
    role: ''
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/Registration', form, {
        headers: { 'Content-Type': 'application/json' }
      });
      toast.success('Registration successful');
      navigate('/');
    } catch {
      toast.error('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="form-container">
        <h2 className="form-title">Register</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="userName" placeholder="Username" value={form.userName} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
          <input type="text" name="aadhar" placeholder="Aadhar Number" value={form.aadhar} onChange={handleChange} required />
          <input type="text" name="phn" placeholder="Phone Number" value={form.phn} onChange={handleChange} required />
          <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
          <select name="role" value={form.role} onChange={handleChange} required>
            <option value="">Select Role</option>
            <option value="user">User</option>
          </select>
          <button type="submit" disabled={loading}>
            {loading ? <span className="spinner"></span> : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}



