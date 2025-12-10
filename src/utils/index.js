export const getInitials = (name) => {
  if (!name) return "";

  const words = name.split(" ");

  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
};

export const formatDateTime = () => {
  const date = new Date();
  const options = { day: 'numeric', month: 'short', year: 'numeric' };
  const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
  
  const dateStr = date.toLocaleDateString('en-GB', options);
  const timeStr = date.toLocaleTimeString('en-US', timeOptions);
  
  return `${dateStr} • ${timeStr}`;
};