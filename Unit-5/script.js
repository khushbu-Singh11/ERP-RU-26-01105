// Fetch the portfolio data from the external JSON file.
fetch("data/portfolio.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not load portfolio.json");
    return response.json();
  })
  .then(data => {
    document.getElementById("student-name").textContent = data.name;
    document.getElementById("student-course").textContent = data.course;
    document.getElementById("about-text").textContent = data.about;
    document.getElementById("education-list").innerHTML =
      data.education.map(item => `<li>${item}</li>`).join("");
    document.getElementById("skills-list").innerHTML =
      data.skills.map(skill => `<span>${skill}</span>`).join("");
    document.getElementById("email").textContent = "Email: " + data.contact.email;
    document.getElementById("phone").textContent = "Phone: " + data.contact.phone;
  })
  .catch(error => {
    document.getElementById("about-text").textContent =
      "Portfolio data could not be loaded. Please run this website using GitHub Pages or a local web server.";
    console.error(error);
  });