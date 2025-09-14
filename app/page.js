// app/page.js
'use client';
import { useState, useEffect } from 'react';
import MonthlyGoals from './components/MonthlyGoals';
import DailyTasks from './components/DailyTasks';
import ScheduledItems from './components/ScheduledItems';
import DailyNotes from './components/DailyNotes';
import { db } from '../lib/firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

// Daily View Component
const DailyView = ({ date }) => {
  const [dailyData, setDailyData] = useState({ tasks: [], schedule: [], notes: '' });

  useEffect(() => {
    if (!date) return;
    const unsub = onSnapshot(doc(db, "daily", date), (doc) => {
      setDailyData(doc.data() || { tasks: [], schedule: [], notes: '' });
    });
    return () => unsub();
  }, [date]);

  const handleUpdateDailyData = async (data) => {
    await setDoc(doc(db, "daily", date), data, { merge: true });
  };

  if (!date) return null;

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-4">
        {new Date(date.replace(/-/g, '/')).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <DailyTasks tasks={dailyData.tasks || []} onUpdate={(tasks) => handleUpdateDailyData({ ...dailyData, tasks })} />
        <ScheduledItems items={dailyData.schedule || []} onUpdate={(schedule) => handleUpdateDailyData({ ...dailyData, schedule })} />
        <DailyNotes notes={dailyData.notes || ''} onUpdate={(notes) => handleUpdateDailyData({ ...dailyData, notes })} />
      </div>
    </div>
  );
};


// Main Home Component
export default function Home() {
  const [currentMonth, setCurrentMonth] = useState(new Date().toISOString().slice(0, 7));
  const [monthlyData, setMonthlyData] = useState({ goals: [], notes: '' });
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'monthly', currentMonth), (doc) => {
      setMonthlyData(doc.data() || { goals: [], notes: '' });
    });
    return () => unsub();
  }, [currentMonth]);

  const handleUpdateMonthlyData = async (data) => {
    await setDoc(doc(db, 'monthly', currentMonth), data, { merge: true });
  };

  const daysInMonth = new Date(
    parseInt(currentMonth.slice(0, 4)),
    parseInt(currentMonth.slice(5, 7)),
    0
  ).getDate();

  const renderCalendar = () => {
    return (
      <div className="grid grid-cols-7 gap-4">
        {[...Array(daysInMonth).keys()].map(i => {
          const day = String(i + 1).padStart(2, '0');
          const fullDate = `${currentMonth}-${day}`;
          return (
            <div
              key={i}
              className={`p-4 border text-center cursor-pointer rounded-md transition-colors ${selectedDate === fullDate ? 'bg-blue-500 text-white' : 'bg-white hover:bg-blue-100'}`}
              onClick={() => setSelectedDate(fullDate)}
            >
              {i + 1}
            </div>
          )
        })}
      </div>
    );
  };

  return (
    <main className="p-4 md:p-10 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">Activity Planner</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold mb-4">{new Date(currentMonth.replace(/-/g, '/')).toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
            {renderCalendar()}
          </div>
        </div>
        <div className="space-y-8">
          <MonthlyGoals goals={monthlyData.goals || []} onUpdate={(goals) => handleUpdateMonthlyData({ ...monthlyData, goals })} />
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Monthly Notes</h2>
            <textarea
              value={monthlyData.notes || ''}
              onChange={(e) => handleUpdateMonthlyData({ ...monthlyData, notes: e.target.value })}
              className="w-full p-2 border rounded-md"
              rows="4"
              placeholder="Write your notes for the month..."
            ></textarea>
          </div>
        </div>
      </div>
      <DailyView date={selectedDate} />
    </main>
  );
}