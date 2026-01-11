import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');

  const authHeader = { Authorization: 'Basic ' + btoa('admin:password') };

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:3001/tasks', { headers: authHeader });
    setTasks(res.data);
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post('http://localhost:3001/tasks', { title, deadline }, { headers: authHeader });
    setTitle('');
    fetchTasks();
  };

  const toggleTask = async (id: number, currentStatus: boolean) => {
    await axios.patch(`http://localhost:3001/tasks/${id}`, { isDone: !currentStatus }, { headers: authHeader });
    fetchTasks();
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Todo App</h1>
      <form onSubmit={addTask}>
        <input placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
        <button type="submit">Add Task</button>
      </form>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input type="checkbox" checked={task.isDone} onChange={() => toggleTask(task.id, task.isDone)} />
            {task.title} - {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;