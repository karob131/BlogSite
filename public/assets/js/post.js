document.addEventListener("DOMContentLoaded", () => {
  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach(btn => {
    btn.addEventListener("click", async () => {
        const index = btn.dataset.index;

        const response = await fetch("/delete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ index })
        });

        if (response.ok) {
            location.reload(); // refresh to show updated list
        } else {
            alert("Error deleting post");
        }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const editButtons = document.querySelectorAll(".edit-btn");

    editButtons.forEach(btn => {
        btn.addEventListener("click", async() => {
            const form = btn.closest(".actions").nextElementSibling.querySelector(".edit-form");
            const textarea = form.querySelector("textarea");
            const index = btn.dataset.index; 
            if (form.style.display === "block") {
                form.style.display = "none";
            } else {
                form.style.display = "block";
            }
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const latestPost = textarea.value;

                const response = await fetch("/edit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ index, latestPost })
                });

                if (response.ok) {
                window.location.reload();
                } else {
                console.error("Error editing post");
                }
            });
            

            
        });
    });
});