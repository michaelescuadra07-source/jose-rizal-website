// JavaScript to scroll to the target element with a margin top to show the title above the navbar
function scrollToElement(targetId) {
    const navbarHeight = document.querySelector('.navbar').offsetHeight; // Get navbar height
    const targetElement = document.getElementById(targetId); // Get the target element
    if (targetElement) {
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20; // Calculate the target position
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth' // Smooth scroll effect
        });
    }
}

// Function to handle the click on table of contents links
function handleTOCClick(event) {
    event.preventDefault(); // Prevent default anchor behavior
    const targetId = event.target.getAttribute('href').substring(1); // Get target id from href attribute
    scrollToElement(targetId); // Scroll to the target element
}

// Attach click event listener to all table of contents links
const tocLinks = document.querySelectorAll('.card-body a[rel="style"]');
tocLinks.forEach(link => {
    link.addEventListener('click', handleTOCClick);
});
