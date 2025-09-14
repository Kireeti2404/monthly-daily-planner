// app/components/DailyNotes.js
'use client';

// ... (paste the exact same DailyNotes component code from the previous response here)
const DailyNotes = ({ notes, onUpdate }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Daily Notes</h2>
      <textarea
        value={notes}
        onChange={(e) => onUpdate(e.target.value)}
        className="w-full p-2 border rounded-md"
        rows="4"
        placeholder="Write your notes for the day..."
      ></textarea>
    </div>
  );
};

export default DailyNotes;