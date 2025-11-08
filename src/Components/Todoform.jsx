import { useState } from "react";
function Todoform({ activity, setactivity }) {
  const [newActivity, setNewActivity] = useState("");

  function handleChange(e) {
    setNewActivity(e.target.value);
  }

  function addNewActivity() {
    if (!newActivity.trim()) return;
    setactivity([...activity, { id: Date.now(), activity: newActivity }]);
    setNewActivity("");
  }

  return (
    <div className="bg-white mt-3 p-5 rounded-xl shadow-md w-full max-w-sm">
      <h1 className="text-xl font-semibold mb-3">Manage Activities</h1>
      
      <input
        type="text"
        placeholder="Enter new activity"
        className="w-full p-2 border rounded-md mb-2 focus:outline-purple-600"
        onChange={handleChange}
        value={newActivity}
      />

      <button
        onClick={addNewActivity}
        className="bg-purple-600 hover:bg-purple-700 text-white w-full py-2 rounded-md transition"
      >
        Add
      </button>
    </div>
  );
}
export default Todoform;
