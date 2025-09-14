// app/components/DailyTasks.js
'use client';
import { useState } from 'react';

// ... (paste the exact same DailyTasks component code from the previous response here)
const DailyTasks = ({ tasks, onUpdate }) => {
  const [newTask, setNewTask] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editingText, setEditingText] = useState('');

  const handleAddTask = () => {
    if (newTask.trim() !== '') {
      onUpdate([...tasks, { text: newTask, completed: false }]);
      setNewTask('');
    }
  };

  const handleToggleCompleted = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    onUpdate(updatedTasks);
  };

  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    onUpdate(updatedTasks);
  };
  
  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditingText(tasks[index].text);
  };

  const handleSaveEdit = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].text = editingText;
    onUpdate(updatedTasks);
    setEditingIndex(-1);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Daily Tasks</h2>
      <div className="flex mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-grow p-2 border rounded-l-md"
          placeholder="Add a new task"
        />
        <button onClick={handleAddTask} className="bg-blue-500 text-white p-2 rounded-r-md">Add</button>
      </div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleCompleted(index)}
                className="mr-2"
              />
               {editingIndex === index ? (
              <input
                type="text"
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                className="flex-grow p-2 border rounded-md"
              />
            ) : (
              <span className={task.completed ? 'line-through' : ''}>{task.text}</span>
            )}
            </div>
            <div>
            {editingIndex === index ? (
                <button onClick={() => handleSaveEdit(index)} className="text-green-500 mr-2">Save</button>
              ) : (
                <button onClick={() => handleEdit(index)} className="text-yellow-500 mr-2">Edit</button>
              )}
              <button onClick={() => handleDeleteTask(index)} className="text-red-500">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DailyTasks;