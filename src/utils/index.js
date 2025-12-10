// Generates initials (e.g., "My Notes" -> "MN")
export const getInitials = (name) => {
    if (!name) return "";
    const words = name.split(" ");
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  };
  
  // Formats date and time like "9 Mar 2023 • 10:10 AM"
  export const formatDateTime = () => {
    const date = new Date();
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
    
    const dateStr = date.toLocaleDateString('en-GB', options);
    const timeStr = date.toLocaleTimeString('en-US', timeOptions);
    
    return `${dateStr} • ${timeStr}`;
  };