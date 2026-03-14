import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch(e) {
    return null;
  }
}

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(null); 
  
  const token = localStorage.getItem('token');
  const user = parseJwt(token);
  const navigate = useNavigate();

  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch tasks');
      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.put(`/tasks/${isEditing}`, { title, description });
      } else {
        await api.post('/tasks', { title, description });
      }
      fetchTasks();
      setTitle('');
      setDescription('');
      setIsEditing(null);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save task');
    }
  };

  const handleEdit = (task) => {
    setIsEditing(task.id);
    setTitle(task.title);
    setDescription(task.description || '');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete task');
    }
  };

  return (
    <div>
      <div className="navbar">
        <h2>Dashboard</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           {user && <span>Role: <strong>{user.role}</strong> ({user.sub})</span>}
           <button onClick={handleLogout} className="btn btn-danger" style={{width: 'auto'}}>Logout</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto 2rem auto' }}>
        <h3>{isEditing ? 'Edit Task' : 'Create Task'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <button type="submit" className="btn">{isEditing ? 'Update Task' : 'Add Task'}</button>
          {isEditing && (
            <button type="button" className="btn" style={{marginTop: '0.5rem', backgroundColor: '#95a5a6'}} onClick={() => {
              setIsEditing(null);
              setTitle('');
              setDescription('');
            }}>Cancel</button>
          )}
        </form>
      </div>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-item">
            <div>
              <h3 style={{marginBottom: '0.2rem'}}>{task.title}</h3>
              <p style={{marginTop: 0, color: '#666'}}>{task.description}</p>
              <small>Created: {new Date(task.created_at).toLocaleString()}</small>
              {user?.role === 'admin' && <div style={{marginTop: '0.5rem'}}><small>Owner ID: {task.owner_id}</small></div>}
            </div>
            <div className="task-actions">
              {(user?.role !== 'admin') && <button onClick={() => handleEdit(task)} className="btn" style={{width: 'auto'}}>Edit</button>}
              <button onClick={() => handleDelete(task.id)} className="btn btn-danger" style={{width: 'auto'}}>Delete</button>
            </div>
          </div>
        ))}
        {tasks.length === 0 && <div className="card" style={{textAlign: 'center'}}>No tasks found. Create one!</div>}
      </div>
    </div>
  );
};

export default Dashboard;
