import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [salary, setSalary] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('employees');
    if (saved) {
      const loaded = JSON.parse(saved);
      setEmployees(loaded);
      console.log('Loaded employees:', loaded);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
    console.log('Saved employees:', employees);
  }, [employees]);

  const addOrUpdateEmployee = (e) => {
    e.preventDefault();
    if (!name || !position || !salary) return;

    if (editingId) {
      // Update
      setEmployees(employees.map(emp => 
        emp.id === editingId 
          ? { ...emp, name, position, salary: Number(salary) }
          : emp
      ));
      setEditingId(null);
    } else {
      // Add
      const newEmp = {
        id: Date.now(),
        name,
        position,
        salary: Number(salary)
      };
      setEmployees([...employees, newEmp]);
    }
    setName('');
    setPosition('');
    setSalary('');
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const editEmployee = (emp) => {
    setName(emp.name);
    setPosition(emp.position);
    setSalary(emp.salary);
    setEditingId(emp.id);
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Employee Management</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Form */}
      <form onSubmit={addOrUpdateEmployee} className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="input"
        />
        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          className="input"
        />
        <button type="submit" className="btn">
          {editingId ? 'Update' : 'Add'} Employee
        </button>
        {editingId && (
          <button type="button" onClick={() => {setEditingId(null); setName(''); setPosition(''); setSalary('');}} className="btn cancel">
            Cancel
          </button>
        )}
      </form>

      {/* Table */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.position}</td>
              <td>${emp.salary}</td>
              <td>
                <button onClick={() => editEmployee(emp)} className="btn edit">Edit</button>
                <button onClick={() => deleteEmployee(emp.id)} className="btn delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Total employees: {employees.length}</p>
    </div>
  );
}

export default App;
