import React, { useState, useRef, useEffect } from "react";
import "./CreateGroupModal.css";

const COLORS = ["#B38BFA", "#FF79F2", "#43E6FC", "#F19576", "#0047FF", "#6691FF"];

const CreateGroupModal = ({ closeModal, createGroup }) => {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const modalRef = useRef();

  // Close when clicking outside
  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      closeModal();
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSave = () => {
    if (groupName.length < 2) {
      alert("Group name must be at least 2 characters.");
      return;
    }
    if (!selectedColor) {
      alert("Please select a color.");
      return;
    }
    createGroup(groupName, selectedColor);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef}>
        <h3>Create New group</h3>
        <div className="input-group">
          <label>Group Name</label>
          <input
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>Choose Color</label>
          <div className="color-options">
            {COLORS.map((color) => (
              <span
                key={color}
                className={`color-circle ${selectedColor === color ? "selected" : ""}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              ></span>
            ))}
          </div>
        </div>
        <button className="create-btn" onClick={handleSave}>Create</button>
      </div>
    </div>
  );
};

export default CreateGroupModal;