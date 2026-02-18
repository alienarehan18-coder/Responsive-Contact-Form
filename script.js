document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  if (!email.includes("@")) alert("Invalid email!");
  else alert("Message sent successfully!");
};
