// Grab the elements
const messageBox = document.querySelector('textarea'); // the text area
const sendBtn = document.querySelector('input[type="submit"]'); // the send button

// Add a click handler
sendBtn.addEventListener('click', function(e) {
  e.preventDefault(); // stop the form from actually submitting
  const txt = messageBox.value.trim();
  
  if (txt) {
    // Here's where you'd do something with the message,
    // e.g. send it via fetch() to a backend, or just show it.
    console.log('Message sent:', txt);
    alert('Message sent! (check the console)');
    
    // clear the box after "sending"
    messageBox.value = '';
  } else {
    alert('Write something before hitting send!');
  }
});