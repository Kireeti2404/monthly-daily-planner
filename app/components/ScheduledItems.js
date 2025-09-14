// app/components/ScheduledItems.js
'use client';
import { useState } from 'react';

// ... (paste the exact same ScheduledItems component code from the previous response here)
const ScheduledItems = ({ items, onUpdate }) => {
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);

  const handleAddItem = () => {
    if (time && description) {
      onUpdate([...items, { time, description }]);
      setTime('');
      setDescription('');
    }
  };

  const handleDeleteItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    onUpdate(updatedItems);
  };
  
  const handleEdit = (index) => {
    setEditingIndex(index);
    setTime(items[index].time);
    setDescription(items[index].description);
  };
  
  const handleSaveEdit = (index) => {
    const updatedItems = [...items];
    updatedItems[index] = { time, description };
    onUpdate(updatedItems);
    setEditingIndex(-1);
    setTime('');
    setDescription('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Daily Schedule</h2>
      <div className="flex mb-4">
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="p-2 border rounded-l-md"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-grow p-2 border"
          placeholder="Event description"
        />
        {editingIndex === -1 ? (
          <button onClick={handleAddItem} className="bg-blue-500 text-white p-2 rounded-r-md">Add</button>
        ) : (
          <button onClick={() => handleSaveEdit(editingIndex)} className="bg-green-500 text-white p-2 rounded-r-md">Save</button>
        )}
      </div>
      <ul>
        {items.map((item, index) => (
          <li key={index} className="flex items-center justify-between mb-2">
            <span>{item.time} - {item.description}</span>
            <div>
              <button onClick={() => handleEdit(index)} className="text-yellow-500 mr-2">Edit</button>
              <button onClick={() => handleDeleteItem(index)} className="text-red-500">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ScheduledItems;