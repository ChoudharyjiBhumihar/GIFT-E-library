// Switch between dashboard sections
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.classList.add('hidden'));
  document.getElementById(sectionId).classList.remove('hidden');
}

// Simulated search function (replace with database query later)
function searchBooks() {
  const query = document.getElementById('searchInput').value;
  const resultsDiv = document.getElementById('searchResults');
  
  if (query.trim() === "") {
    resultsDiv.innerHTML = "<p>Please enter a search term.</p>";
    return;
  }

  // Example dummy data (replace with DB fetch)
  const books = [
    { name: "C Programming", author: "Dennis Ritchie" },
    { name: "Java Fundamentals", author: "James Gosling" },
    { name: "Python for Beginners", author: "Guido van Rossum" }
  ];

  const filtered = books.filter(book => 
    book.name.toLowerCase().includes(query.toLowerCase()) || 
    book.author.toLowerCase().includes(query.toLowerCase())
  );

  if (filtered.length === 0) {
    resultsDiv.innerHTML = "<p>No books found.</p>";
  } else {
    resultsDiv.innerHTML = filtered.map(b => `<p><strong>${b.name}</strong> by ${b.author}</p>`).join("");
  }
}

// Simulated return function (replace with backend logic)
function returnBook() {
  const bookName = document.getElementById('returnBookName').value;
  const message = document.getElementById('returnMessage');
  
  if (bookName.trim() === "") {
    message.textContent = "Please enter a book name.";
    return;
  }

  // later: send to backend -> update DB
  message.textContent = `✅ Book "${bookName}" returned successfully.`;
  document.getElementById('returnBookName').value = "";
}

// Simulate profile loading (replace with database fetch)
window.onload = () => {
  const profileDiv = document.getElementById('profileDetails');
  profileDiv.innerHTML = `
    <p><strong>Name:</strong> John Doe</p>
    <p><strong>Student ID:</strong> S12345</p>
    <p><strong>Email:</strong> johndoe@email.com</p>
  `;

  // logout
  document.getElementById('logoutBtn').onclick = () => {
    window.location.href = 'login.html';
  };
};
