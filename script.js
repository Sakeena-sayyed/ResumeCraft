// Save data and go to next page
function saveAndNext(event) {
    event.preventDefault();

    var name = document.getElementById("name").value;

    if (!name.trim()) {
        alert("Name is required!");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", document.getElementById("email").value);
    localStorage.setItem("phone", document.getElementById("phone").value);
    localStorage.setItem("dob", document.getElementById("dob").value);
    localStorage.setItem("summary", document.getElementById("summary").value);
    localStorage.setItem("education", document.getElementById("education").value);
    localStorage.setItem("skills", document.getElementById("skills").value);
    localStorage.setItem("projects", document.getElementById("projects").value);
    localStorage.setItem("experience", document.getElementById("experience").value);
    localStorage.setItem("hobbies", document.getElementById("hobbies").value);

    var file = document.getElementById("image").files[0];

    if (file) {
        if (!file.type.startsWith("image/")) {
            alert("Only image files allowed!");
            return;
        }

        var reader = new FileReader();
        reader.onload = function(e) {
            localStorage.setItem("image", e.target.result);
            window.location.href = "template.html";
        };
        reader.readAsDataURL(file);
    } else {
        localStorage.setItem("image", "");
        window.location.href = "template.html";
    }
}

// Load Template
function loadTemplate(type) {

    var name = localStorage.getItem("name");
    var email = localStorage.getItem("email");
    var phone = localStorage.getItem("phone");
    var dob = localStorage.getItem("dob");
    var summary = localStorage.getItem("summary");
    var education = localStorage.getItem("education");
    var skills = localStorage.getItem("skills") || "";
    var projects = localStorage.getItem("projects");
    var experience = localStorage.getItem("experience");
    var hobbies = localStorage.getItem("hobbies") || "";
    var image = localStorage.getItem("image");

    // ✅ Convert "-" into bullet points
    education = education.replace(/^- /gm, "• ");
    skills = skills.replace(/^- /gm, "• ");
    projects = projects.replace(/^- /gm, "• ");
    experience = experience.replace(/^- /gm, "• ");
    hobbies = hobbies.replace(/^- /gm, "• ");

    var resume = document.getElementById("resume");

    if (type == "simple") {
        resume.className = "card p-4 template1";
    } 
    else if (type == "advance") {
        resume.className = "card p-4 template2";
    } 
    else {
        resume.className = "card p-4 template3";
    }

    var imgTag = "";
    if (image) {
        imgTag = "<img src='" + image + "'><br>";
    }

    resume.innerHTML =
        imgTag +
        "<h3>" + name + "</h3>" +
        "<p>" + email + " | " + phone + " | " + dob + "</p>" +

        "<div class='section'><h5>About Me:</h5><p>" + summary + "</p></div>" +

        "<div class='section'><h5>Education:</h5><p>" + education + "</p></div>" +

        "<div class='section'><h5>Experience:</h5><p>" + experience + "</p></div>" +

        "<div class='section'><h5>Projects:</h5><p>" + projects + "</p></div>" +

        "<div class='section'><h5>Skills:</h5><p>" + skills + "</p></div>" +

        "<div class='section'><h5>Hobbies:</h5><p>" + hobbies + "</p></div>";
}

// Download image
function downloadImage() {

    var element = document.getElementById("pdfArea");

    var name = localStorage.getItem("name") || "User";
    name = name.replace(/\s+/g, "_");

    html2canvas(element, {
        scale: 2,
        useCORS: true
    }).then(function(canvas) {

        var link = document.createElement("a");
        link.download = "resume_" + name + ".png";

        link.href = canvas.toDataURL("image/jpeg", 1.0);
        link.download = "resume_" + name + ".jpg";
        link.click();
    });
}

// Download PDF
function downloadPDF() {

    var element = document.getElementById("pdfArea");

    var sname = localStorage.getItem("name") || "User";
    sname = sname.replace(/\s+/g, "_");

    var opt = {
        margin: 5,
        filename: 'resume_' + sname + '.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2, scrollY: 0 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: {
            mode: ['css', 'legacy'],
            avoid: ['.section']
        }
    };

    html2pdf().set(opt).from(element).save();
}