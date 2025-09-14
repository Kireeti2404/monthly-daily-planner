'use client';
import { useState } from 'react';
const MonthlyGoals = ({ goals, onUpdate }) => {
  const [newGoal, setNewGoal] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editingText, setEditingText] = useState('');

  const handleAddGoal = () => {
    if (newGoal.trim() !== '') {
      onUpdate([...goals, { text: newGoal, completed: false }]);
      setNewGoal('');
    }
  };

  const handleDeleteGoal = (index) => {
    const updatedGoals = goals.filter((_, i) => i !== index);
    onUpdate(updatedGoals);
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditingText(goals[index].text);
  };

  const handleSaveEdit = (index) => {
    const updatedGoals = [...goals];
    updatedGoals[index].text = editingText;
    onUpdate(updatedGoals);
    setEditingIndex(-1);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Monthly Goals</h2>
      <div className="flex mb-4">
        <input
          type="text"
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          className="flex-grow p-2 border rounded-l-md"
          placeholder="Add a new goal"
        />
        <button onClick={handleAddGoal} className="bg-blue-500 text-white p-2 rounded-r-md">Add</button>
      </div>
      <ul>
        {goals.map((goal, index) => (
          <li key={index} className="flex items-center justify-between mb-2">
            {editingIndex === index ? (
              <input
                type="text"
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                className="flex-grow p-2 border rounded-md"
              />
            ) : (
              <span>{goal.text}</span>
            )}
            <div>
              {editingIndex === index ? (
                <button onClick={() => handleSaveEdit(index)} className="text-green-500 mr-2">Save</button>
              ) : (
                <button onClick={() => handleEdit(index)} className="text-yellow-500 mr-2">Edit</button>
              )}
              <button onClick={() => handleDeleteGoal(index)} className="text-red-500">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MonthlyGoals;