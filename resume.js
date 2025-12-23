document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value;

        const AUTHORIZED_USER = "apoorva";
        const AUTHORIZED_PASS = "apoorvahere376";

        if (usernameInput === AUTHORIZED_USER && passwordInput === AUTHORIZED_PASS) { 
            alert(`Access Granted. Your download will begin shortly.`);

            // SUCCESSFUL LOGIN: Trigger Download
            downloadPrivateFile();
            
            // Optional: Redirect after download starts
            // setTimeout(() => { window.location.href = "index1.html"; }, 2000);

        } else {
            alert("Login failed. Unauthorized access.");
            document.getElementById('password').value = '';
        }
    });
});

// Separate function for clarity
function downloadPrivateFile() {
    try {
        // IMPORTANT: Move your PDF into your project folder and use a relative path
        const fileUrl = "Gullapalli_Venkata_Lakshmi_Apoorva.pdf"; 
        const fileName = "Apoorva_Resume.pdf";

        const link = document.createElement("a");
        link.href = fileUrl;
        link.setAttribute("download", fileName);
        link.style.display = "none";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
    } catch (error) {
        console.error("Download failed:", error);
        alert("There was an issue starting the download.");
    }
}