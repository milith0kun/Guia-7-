import { useState } from 'react';
import TaskItem from './TaskItem';
import './App.css';

function App() {
  // Estado para la tarea actual que se está escribiendo
  const [task, setTask] = useState('');
  // Estado para la lista de tareas (ahora incluye fecha y hora)
  const [tasks, setTasks] = useState([]);

  // Función para manejar la adición de nuevas tareas
  const handleAddTask = () => {
    // Validación: evitar tareas vacías
    if (task.trim() === '') {
      alert('Por favor, ingresa una tarea válida');
      return;
    }
    
    // Validación: evitar tareas duplicadas (comparar solo el texto)
    if (tasks.some(taskObj => taskObj.text === task.trim())) {
      alert('Esta tarea ya existe en la lista');
      return;
    }
    
    // Crear objeto de tarea con fecha y hora
    const newTask = {
      text: task.trim(),
      createdAt: new Date().toLocaleString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    
    setTasks([...tasks, newTask]);
    setTask(''); // Limpiar el input después de agregar
  };

  // Función para manejar la eliminación de tareas
  const handleDeleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">To-Do List Mejorada</h1>
      <p className="task-counter">Total de tareas: {tasks.length}</p>
      <div className="input-container">
        <input
          className="task-input"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button className="add-button" onClick={handleAddTask}>Agregar</button>
      </div>
      <ul className="tasks-list">
        {tasks.map((taskObj, index) => (
          <TaskItem key={index} task={taskObj.text} date={taskObj.createdAt} onDelete={handleDeleteTask} index={index} />
        ))}
      </ul>
    </div>
  );
}

export default App;
