// Lets a clickable photo be opened from the keyboard, like a normal button
const onEnterOrSpace = (action) => (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault(); // Space would scroll the page
  action();
};

export default onEnterOrSpace;
