const airtablePAT = "patg6OfzHcuv39mxJ.3424f1a9a3d82392e4bef422a30080c92a589ef8aba8156dcec46f4b80e05121";
const baseId = "appvWAUse6yuwmvcC";
const tableId = "tbleQ7V8KeG2F2dg8";

const profilesContainer = document.getElementById("profiles");

fetch(`https://api.airtable.com/v0/${baseId}/${tableId}`, {
  headers: {
    Authorization: `Bearer ${airtablePAT}`
  }
})
  .then(response => response.json())
  .then(data => {
    data.records.forEach((record, index) => {
      const f = record.fields;

      const fullName = `${f["First Name"] || ""} ${f["Last Name"] || ""}`.trim() || "Unnamed Candidate";
      const experience = f["Years of Experience"] || "N/A";

      const videoEmbed = f["Intro Video"] || f["Intro Video Link"]
        ? `<iframe src="${f["Intro Video"] || f["Intro Video Link"]}" allowfullscreen></iframe>`
        : `<div class="video-placeholder">No Video Available</div>`;

      const resumeLink = f["Resume File"] && f["Resume File"].length > 0
        ? `<a href="${f["Resume File"][0].url}" target="_blank" class="resume-link">Download Resume</a>`
        : "";

      const skills = f["Skills & Certifications"]
        ? f["Skills & Certifications"].split(",").map(skill =>
            `<span class="skill-tag">${skill.trim()}</span>`
          ).join("")
        : "";

      const calendly = f["Calendly Link"]
        ? `<a href="${f["Calendly Link"]}" target="_blank">Book Call</a>`
        : "Not Available";

      const managerRating = f["Manager Rating"] || f["Ratings"] || "";
      let ratingStars = "N/A";
      if (managerRating && !isNaN(managerRating)) {
        const ratingValue = Math.min(Math.max(parseFloat(managerRating), 0), 5);
        const fullStars = "★".repeat(Math.floor(ratingValue));
        const emptyStars = "☆".repeat(5 - Math.floor(ratingValue));
        ratingStars = `<span class="rating">${fullStars}${emptyStars}</span>`;
      }

      const profileHTML = `
        <div class="profile ${index % 2 === 1 ? 'reverse' : ''}">
          <div class="profile-left">
            <h2>${fullName}</h2>
            <div class="section"><strong>Title:</strong> ${f["Current Job Title"] || "N/A"}</div>
            <div class="section"><strong>Company:</strong> ${f["Company Name"] || "N/A"}</div>
            <div class="section"><strong>Industry:</strong> ${f["Industry"] || "N/A"}</div>
            <div class="section"><strong>Email:</strong> ${f["Email"] || "N/A"}</div>
            <div class="section"><strong>Phone:</strong> ${f["Phone Number"] || "N/A"}</div>
            <div class="section"><strong>Location:</strong> ${f["Location"] || "N/A"}</div>
            <div class="section"><strong>Experience:</strong> ${experience} years</div>
            <div class="section"><strong>LinkedIn:</strong> ${f["LinkedIn URL"] ? `<a href="${f["LinkedIn URL"]}" target="_blank">Profile</a>` : "N/A"}</div>
            <div class="section"><strong>Calendly:</strong> ${calendly}</div>
            ${resumeLink}
          </div>
          <div class="profile-right">
            <div class="section"><strong>Intro Video</strong><br>${videoEmbed}</div>
            <div class="section"><strong>Skills & Certifications</strong><br>${skills}</div>
            <div class="section"><strong>Salary Expectations</strong><br>${f["Salary Expectations"] || "N/A"}</div>
            <div class="section"><strong>Availability</strong><br>${f["Availability"] || "N/A"}</div>
            <div class="section"><strong>Manager Rating</strong><br>${ratingStars}</div>
            <div class="section"><strong>Feedback</strong><br>${f["Feedback"] || "N/A"}</div>
          </div>
        </div>
      `;

      profilesContainer.innerHTML += profileHTML;
    });
  })
  .catch(error => {
    console.error("Error loading profiles:", error);
    profilesContainer.innerHTML = `<p>Error loading profiles: ${error.message}</p>`;
  });
