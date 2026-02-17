document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let errorMsg = document.getElementById("errorMsg");

  // Validation
  if (name === "" || email === "" || password === "") {
    errorMsg.textContent = "All fields are required!";
    return;
  }

  if (password.length < 6) {
    errorMsg.textContent = "Password must be at least 6 characters!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check duplicate email
  let emailExists = users.some(user => user.email === email);
  if (emailExists) {
    errorMsg.textContent = "Email already registered!";
    return;
  }

  let userData = { name, email, password };

  // AJAX POST using Fetch (simulated)
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  })
  .then(response => response.json())
  .then(data => {
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    window.location.href = "list.html";
  })
  .catch(error => {
    errorMsg.textContent = "Error submitting data!";
  });
});