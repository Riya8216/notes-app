import React, { useState } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  function handleChange(e) {
    setNote(e.target.value);
  }
  function handleAdd() {
   
    if (note === "") {
      return;
    }

 
    if (editIndex !== null) {
      let updatedList = [...notesList];
      updatedList[editIndex] = note;
      setNotesList(updatedList);
      setEditIndex(null);
    } else {
     
      setNotesList([...notesList, note]);
    }
  
    setNote("");
  }


  function handleDelete(index) {
    let newList = notesList.filter((_, i) => i !== index);
    setNotesList(newList);
  }


  function handleEdit(index) {
    
    setNote(notesList[index]);
    setEditIndex(index);
  }

  return (
    <div style={{ textAlign: "left", marginTop: "40px" }}>
      <h2>Notes App</h2>

      {/* Input */}
      <input
        type="text"
        value={note}
        onChange={handleChange}
        placeholder="Enter note"
      />

      {/* Add / Update Button */}
      <button onClick={handleAdd}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      {/* Notes List with Dynamic Buttons */}
      <ul>
        {notesList.map((item, index) => (
          <li key={index}>
            {item}

            {/* Edit Button */}
            <button onClick={() => handleEdit(index)}>
              Edit
            </button>

            {/* Delete Button */}
            <button onClick={() => handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;