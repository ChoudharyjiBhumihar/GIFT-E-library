function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.classList.add('hidden'));
  document.getElementById(sectionId).classList.remove('hidden');
}

// Dummy book data (replace later with database)
let books = [
  { name: "C Programming", author: "Dennis Ritchie", subject: "C", quantity: 4 },
  { name: "Python Basics", author: "Guido Rossum", subject: "Python", quantity: 6 },
  { name: "Java Mastery", author: "James Gosling", subject: "Java", quantity: 3 }
];

let students = [];
let fines = [];

// Display books
function loadBooks() {
  const tbody = document.querySelector('#bookTable tbody');
  tbody.innerHTML = books.map(b =>
    `<tr><td>${b.name}</td><td>${b.author}</td><td>${b.subject}</td><td>${b.quantity}</td></tr>`
  ).join('');
}

// Add new book
function addBook() {
  const name = document.getElementById('bookName').value;
  const author = document.getElementById('author').value;
  const subject = document.getElementById('subject').value;
  const quantity = parseInt(document.getElementById('quantity').value);
  const msg = document.getElementById('addMsg');

  if (!name || !author || !subject || !quantity) {
    msg.textContent = "⚠️ Please fill all fields!";
    msg.style.color = "red";
    return;
  }

  books.push({ name, author, subject, quantity });
  msg.textContent = "✅ Book added successfully!";
  msg.style.color = "green";
  loadBooks();

  // clear inputs
  document.getElementById('bookName').value = "";
  document.getElementById('author').value = "";
  document.getElementById('subject').value = "";
  document.getElementById('quantity').value = "";
}

// Register student
function registerStudent() {
  const name = document.getElementById('studentName').value;
  const email = document.getElementById('studentEmail').value;
  const id = document.getElementById('studentId').value;
  const msg = document.getElementById('studentMsg');

  if (!name || !email || !id) {
    msg.textContent = "⚠️ Please fill all fields!";
    msg.style.color = "red";
    return;
  }

  students.push({ id, name, email });
  msg.textContent = "✅ Student registered successfully!";
  msg.style.color = "green";
  loadStudents();

  document.getElementById('studentName').value = "";
  document.getElementById('studentEmail').value = "";
  document.getElementById('studentId').value = "";
}

// View students
function loadStudents() {
  const tbody = document.querySelector('#studentTable tbody');
  tbody.innerHTML = students.map(s =>
    `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.email}</td></tr>`
  ).join('');
}

// Issue book
function issueBook() {
  const studentId = document.getElementById('issueStudentId').value;
  const bookName = document.getElementById('issueBookName').value;
  const msg = document.getElementById('issueMsg');

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  if (!studentId || !book) {
    msg.textContent = "⚠️ Invalid student or book name!";
    msg.style.color = "red";
    return;
  }

  if (book.quantity <= 0) {
    msg.textContent = "❌ Book not available!";
    msg.style.color = "red";
    return;
  }

  book.quantity--;
  msg.textContent = `✅ "${bookName}" issued to ${studentId}`;
  msg.style.color = "green";
  loadBooks();
}

// Return book
function returnBook() {
  const studentId = document.getElementById('returnStudentId').value;
  const bookName = document.getElementById('returnBookName').value;
  const msg = document.getElementById('returnMsg');

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  if (!studentId || !book) {
    msg.textContent = "⚠️ Invalid entry!";
    msg.style.color = "red";
    return;
  }

  book.quantity++;
  msg.textContent = `✅ "${bookName}" returned by ${studentId}`;
  msg.style.color = "green";
  loadBooks();
}

// Manage fines (dummy data)
function loadFines() {
  const tbody = document.querySelector('#fineTable tbody');
  fines = [
    { studentId: "S101", book: "C Programming", fine: 50 },
    { studentId: "S102", book: "Java Mastery", fine: 20 }
  ];
  tbody.innerHTML = fines.map(f =>
    `<tr><td>${f.studentId}</td><td>${f.book}</td><td>${f.fine}</td>
    <td><button onclick="clearFine('${f.studentId}')">Clear</button></td></tr>`
  ).join('');
}

function clearFine(studentId) {
  fines = fines.filter(f => f.studentId !== studentId);
  loadFines();
}

// Book quantity by subject
function loadBookQuantity() {
  const subjects = {};
  books.forEach(b => {
    subjects[b.subject] = (subjects[b.subject] || 0) + b.quantity;
  });

  const tbody = document.querySelector('#quantityTable tbody');
  tbody.innerHTML = Object.keys(subjects)
    .map(sub => `<tr><td>${sub}</td><td>${subjects[sub]}</td></tr>`)
    .join('');
}

// On page load
window.onload = () => {
  loadBooks();
  loadStudents();
  loadFines();
  loadBookQuantity();

  document.getElementById('logoutBtn').onclick = () => {
    window.location.href = 'login.html';
  };
};
