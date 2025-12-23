document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const closeBtn = document.querySelector(".close-btn");

    document.querySelectorAll(".certificate_container").forEach(card => {
        card.addEventListener("click", () => {
            const imgPath = card.querySelector("img").src;
            const titleText = card.querySelector(".certificate_desc").innerText;
            // Use innerHTML to capture the links
            const hiddenContent = card.querySelector(".certificate_caption").innerHTML;

            modalImg.src = imgPath;
            modalTitle.innerText = titleText;
            modalDesc.innerHTML = hiddenContent; // Injects links and text

            modal.style.display = "block";
            document.body.style.overflow = "hidden"; // Stops main page scroll
        });
    });

    const closeModal = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Restores main page scroll
    };

    closeBtn.onclick = closeModal;
    window.onclick = (e) => { if(e.target == modal) closeModal(); };
});