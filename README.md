# Web Development Laboratory – Practical File

**Student:** Khushbu Kumari Singh  
**Course:** B.Tech – Computer Science and Engineering (AI & ML)  
**University:** Rungta International Skills University, Bhilai  
**Course:** Web Development: HTML, CSS and JavaScript  
**Course Code:** RU-100-01-00002-V2

## Practicals
1. HTML Fundamentals – Personal Profile Webpage
2. HTML5 – Online Event Registration Page
3. CSS – Responsive Student Information Card
4. JavaScript – Interactive Simple Calculator
5. Web Hosting and Deployment – Personal Portfolio Website

## JSON in Practical 5
The fifth practical stores portfolio content in `Practical-5-Portfolio-JSON/data/portfolio.json`.
The `script.js` file loads it using `fetch()` and `response.json()` and displays the data on the portfolio page. Keep the JSON file in the `data` folder.

## Run locally
Open practical 1, 2, or 3 `index.html` in a browser. Practical 4 also works by opening its `index.html`.
For Practical 5, run the folder through a local web server (for example, VS Code Live Server), because browsers may block `fetch()` from a `file://` URL.

## GitHub Pages deployment (Practical 5)
1. Create a public GitHub repository.
2. Upload the contents of `Practical-5-Portfolio-JSON` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for deployment and open the published URL to test the page.
6. Replace the sample contact values in `data/portfolio.json` before publishing, if you want to display contact details.

Each practical is kept in a separate folder as required by the question sheet.
