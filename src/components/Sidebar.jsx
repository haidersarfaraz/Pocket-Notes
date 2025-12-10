import React from "react";
import { getInitials } from "../utils";
import "./Sidebar.css";

const Sidebar = ({ groups, selectedGroupId, onSelectGroup, onOpenModal }) => {
  return (
    <div className="sidebar">
      <h2>Pocket Notes</h2>
      <div className="group-list">
        
        {groups.map((group) => (
          <div
            key={group.id}
            className={`group-item ${selectedGroupId === group.id ? "selected" : ""}`}
            onClick={() => onSelectGroup(group.id)}
          >
            <div className="group-icon" style={{ backgroundColor: group.color }}>
              {getInitials(group.name)}
            </div>
            <span className="group-name">{group.name}</span>
          </div>
        ))}
      </div>
      <button className="add-btn" onClick={onOpenModal}></button>
    </div>
  );
};

export default Sidebar;