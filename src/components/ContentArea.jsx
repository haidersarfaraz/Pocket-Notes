import React, { useState } from "react";
import { getInitials, formatDateTime } from "../utils"; // Import helper
import "./ContentArea.css";
import img from "./../assets/img.jpg"

const ContentArea = ({ group, notes, onAddNote, onBack, isMobile }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim()) {
      onAddNote(text);
      setText("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!group) {
    return (
      <div className="empty-state">
        <img src={img} alt="Pocket Notes" />
        <h1>Pocket Notes</h1>
        <p>Send and receive messages without keeping your phone online.<br/>
        Use Pocket Notes on up to 4 linked devices and 1 mobile phone</p>
        <div className="encrypted-lock">🔒 end-to-end encrypted</div>
      </div>
    );
  }

  return (
    <div className="content-area">
      <div className="content-header">
        {isMobile && <button className="back-btn" onClick={onBack}>←</button>}
        <div className="group-icon" style={{ backgroundColor: group.color }}>
          {getInitials(group.name)}
        </div>
        <h2>{group.name}</h2>
      </div>

      <div className="notes-list">
        {notes.map((note) => (
          <div className="note-card" key={note.id}>
             {/* Using simple splitting for demo, use the utils helper in real app */}
            <p className="note-text">{note.content}</p>
            <div className="note-meta">{note.timestamp}</div> 
          </div>
        ))}
      </div>

      <div className="input-area">
        <textarea
          placeholder="Enter your text here..........."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        ></textarea>
        <button 
          className="send-btn" 
          disabled={!text.trim()} 
          onClick={handleSend}
          style={{ color: text.trim() ? '#001F8B' : '#ababab' }}
        >
          ➤
        </button>
      </div>
    </div>
  );
};

export default ContentArea;