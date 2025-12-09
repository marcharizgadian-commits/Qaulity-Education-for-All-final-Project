function showAction(type) {
    const output = document.getElementById("action-output");

    let text = "";

    if (type === 1) {
        text = `
            <h3>Actions for Individuals</h3>
            <ul>
                <li>Support local schools with volunteer work.</li>
                <li>Donate books or educational materials.</li>
                <li>Encourage others to value lifelong learning.</li>
            </ul>
        `;
    }
    else if (type === 2) {
        text = `
            <h3>Actions for Schools</h3>
            <ul>
                <li>Promote inclusive learning spaces.</li>
                <li>Provide training opportunities for teachers.</li>
                <li>Integrate digital tools for improved learning.</li>
            </ul>
        `;
    }
    else if (type === 3) {
        text = `
            <h3>Actions for Communities</h3>
            <ul>
                <li>Organize reading programs for children.</li>
                <li>Build safe and accessible learning centers.</li>
                <li>Support educational programs for marginalized groups.</li>
            </ul>
        `;
    }

    output.innerHTML = text;
}
{
  "dalle.text2im": {
    "prompt": "Modern flat illustration background themed 'Quality Education for All'. Wide 1920x1080 composition suitable as a website hero background. Soft gradients, educational icons (books, lightbulb, globe), diverse students learning together, clean vector style, minimal so text placed on top remains readable.",
    "size": "1920x1080"
  }
}

<script>
    const modal = document.getElementById("zoomModal");
    const modalImg = document.getElementById("zoomImage");
    const images = document.querySelectorAll(".zoomable");
    const closeBtn = document.querySelector(".close");

    images.forEach(img => {
        img.onclick = function() {
            modal.style.display = "block";
            modalImg.src = this.src;
        };
    });

    closeBtn.onclick = function() {
        modal.style.display = "none";
    };

    // Close when clicking outside the image
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    };
</script>
<script>
const toggle = document.getElementById("theme-toggle");
const body = document.body;

toggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    // Save preference
    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
}
</script>

