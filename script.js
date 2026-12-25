
// Get HTML elements
const form = document.getElementById("applicationForm");
const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const statusInput = document.getElementById("status");
const applicationList = document.getElementById("applicationList");

// Load saved applications
let applications = JSON.parse(
    localStorage.getItem("applications")
) || [];

// Display applications
function displayApplications() {

    applicationList.innerHTML = "";

    if (applications.length === 0) {
        applicationList.innerHTML =
            "<p>No applications added yet.</p>";
    }

    applications.forEach((app, index) => {

        const div = document.createElement("div");
        div.className = "application-item";

        div.innerHTML = `
            <h3>${app.company}</h3>
            <p>Role: ${app.role}</p>
            <p>Status: <strong>${app.status}</strong></p>
            <button onclick="deleteApplication(${index})">
                Delete
            </button>
        `;

        applicationList.appendChild(div);
    });

    updateStatistics();
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}

// Add new application
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const newApplication = {
        company: companyInput.value.trim(),
        role: roleInput.value.trim(),
        status: statusInput.value
    };

    applications.push(newApplication);

    form.reset();

    displayApplications();
});

// Delete application
function deleteApplication(index) {

    applications.splice(index, 1);

    displayApplications();
}

// Update dashboard statistics
function updateStatistics() {

    document.getElementById("total").textContent =
        applications.length;

    document.getElementById("interviews").textContent =
        applications.filter(app =>
            app.status === "Interview"
        ).length;

    document.getElementById("selected").textContent =
        applications.filter(app =>
            app.status === "Selected"
        ).length;
}

// Initial display
displayApplications();
