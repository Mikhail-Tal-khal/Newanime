// JavaScript to handle dropdown on mobile devices
document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll('.dropdown');

    // Add click event for mobile devices
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                const content = this.querySelector('.dropdown-content');
                if (content.style.display === 'block') {
                    content.style.display = 'none';
                } else {
                    content.style.display = 'block';
                }
                e.stopPropagation();
            }
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
            dropdowns.forEach(dropdown => {
                dropdown.querySelector('.dropdown-content').style.display = 'none';
            });
        }
    });
});

function toggleDropdown() {
    document.getElementById("dropdownMenu").classList.toggle("show-dropdown");
}
window.onclick = function (event) {
    if (!event.target.matches('.register-btn')) {
        let dropdowns = document.getElementsByClassName("dropdown");
        for (let i = 0; i < dropdowns.length; i++) {
            let openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show-dropdown')) {
                openDropdown.classList.remove('show-dropdown');
            }
        }
    }
}

function openPopup() {
    document.getElementById("popup").style.display = "block";
}
function closePopup() {
    document.getElementById("popup").style.display = "none";
}