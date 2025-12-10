import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ContentArea from "./components/ContentArea";
import CreateGroupModal from "./components/CreateGroupModal";
import "./App.css";

function App() {
  const [groups, setGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [notes, setNotes] = useState({}); // Object structure: { groupId: [notes] }
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedGroups = JSON.parse(localStorage.getItem("pocketGroups"));
    const savedNotes = JSON.parse(localStorage.getItem("pocketNotes"));
    if (savedGroups) setGroups(savedGroups);
    if (savedNotes) setNotes(savedNotes);

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Save to LocalStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("pocketGroups", JSON.stringify(groups));
    localStorage.setItem("pocketNotes", JSON.stringify(notes));
  }, [groups, notes]);

  const createGroup = (groupName, color) => {
    // Duplicate check
    if (groups.some((group) => group.name.toLowerCase() === groupName.toLowerCase())) {
      alert("Group name already exists!");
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

  const addNote = (content) => {
    if (!selectedGroupId || !content.trim()) return;

    const newNote = {
      id: Date.now(),
      content: content,
      timestamp: new Date().toLocaleString(), // You can use the helper util here
    };

    setNotes((prev) => ({
      ...prev,
      [selectedGroupId]: [newNote, ...(prev[selectedGroupId] || [])],
    }));
  };

  // Function to Delete a Note
  const handleDeleteNote = (noteId) => {
    const updatedGroupNotes = notes[selectedGroupId].filter((n) => n.id !== noteId);
    setNotes({ ...notes, [selectedGroupId]: updatedGroupNotes });
  };

  // Function to Update a Note
  const handleUpdateNote = (noteId, newContent) => {
    const updatedGroupNotes = notes[selectedGroupId].map((n) =>
      n.id === noteId ? { ...n, content: newContent } : n // Updates content
    );
    setNotes({ ...notes, [selectedGroupId]: updatedGroupNotes });
  };

  // Logic for Mobile View rendering
  const handleGroupSelect = (id) => {
    setSelectedGroupId(id);
  };

  const handleBack = () => {
    setSelectedGroupId(null);
  };

  return (
    <div className="app-container">
      {/* Sidebar is hidden on mobile if a group is selected */}
      {(!isMobile || !selectedGroupId) && (
        <Sidebar
          groups={groups}
          selectedGroupId={selectedGroupId}
          onSelectGroup={handleGroupSelect}
          onOpenModal={() => setIsModalOpen(true)}
        />
      )}

      {/* Content is hidden on mobile if no group is selected */}
      {(!isMobile || selectedGroupId) && (
        <ContentArea
          group={groups.find((g) => g.id === selectedGroupId)}
          notes={notes[selectedGroupId] || []}
          onAddNote={addNote}
          onBack={handleBack}
          isMobile={isMobile}
        />
      )}

      {isModalOpen && (
        <CreateGroupModal
          closeModal={() => setIsModalOpen(false)}
          createGroup={createGroup}
        />
      )}
    </div>
  );
}

export default App;