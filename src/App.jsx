import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ContentArea from "./components/ContentArea";
import CreateGroupModal from "./components/CreateGroupModal";
import "./App.css";

function App() {
  const [groups, setGroups] = useState(() => {
    const saved = localStorage.getItem("pocketGroups");
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("pocketNotes");
    return saved ? JSON.parse(saved) : {};
  });

  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem("pocketGroups", JSON.stringify(groups));
    localStorage.setItem("pocketNotes", JSON.stringify(notes));
  }, [groups, notes]);

  const handleCreateGroup = (groupName, color) => {
    const isDuplicate = groups.some(
      (group) => group.name.toLowerCase() === groupName.toLowerCase()
    );

    if (isDuplicate) {
      alert("Group name already exists! Please choose a different name.");
      return;
    }

    const newGroup = {
      id: Date.now().toString(),
      name: groupName,
      color: color,
    };
    setGroups([...groups, newGroup]);
    setIsModalOpen(false);
  };

  const handleAddNote = (content) => {
    if (!selectedGroupId || !content.trim()) return;

    const newNote = {
      id: Date.now(),
      content: content,
      timestamp: new Date().toLocaleString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      }).replace(',', ' •')
    };

    setNotes((prevNotes) => {
      const groupNotes = prevNotes[selectedGroupId] || [];
      return {
        ...prevNotes,
        [selectedGroupId]: [...groupNotes, newNote], 
      };
    });
  };

  const handleDeleteNote = (noteId) => {
    if (!selectedGroupId) return;
    setNotes((prevNotes) => {
      const updatedNotes = prevNotes[selectedGroupId].filter((n) => n.id !== noteId);
      return { ...prevNotes, [selectedGroupId]: updatedNotes };
    });
  };

  const handleUpdateNote = (noteId, newContent) => {
    if (!selectedGroupId) return;
    setNotes((prevNotes) => {
      const updatedNotes = prevNotes[selectedGroupId].map((n) =>
        n.id === noteId ? { ...n, content: newContent } : n
      );
      return { ...prevNotes, [selectedGroupId]: updatedNotes };
    });
  };

  const handleGroupSelect = (id) => setSelectedGroupId(id);
  const handleBackToSidebar = () => setSelectedGroupId(null);

  return (
    <div className="app-container">
      {(!isMobile || !selectedGroupId) && (
        <Sidebar
          groups={groups}
          selectedGroupId={selectedGroupId}
          onSelectGroup={handleGroupSelect}
          onOpenModal={() => setIsModalOpen(true)}
        />
      )}

      {(!isMobile || selectedGroupId) && (
        <ContentArea
          group={groups.find((g) => g.id === selectedGroupId)}
          notes={notes[selectedGroupId] || []}
          onAddNote={handleAddNote}
          onBack={handleBackToSidebar}
          isMobile={isMobile}
          onDeleteNote={handleDeleteNote}
          onUpdateNote={handleUpdateNote}
        />
      )}

      {isModalOpen && (
        <CreateGroupModal
          closeModal={() => setIsModalOpen(false)}
          createGroup={handleCreateGroup}
        />
      )}
    </div>
  );
}

export default App;