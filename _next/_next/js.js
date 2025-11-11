const skillItems = document.querySelectorAll(".skill-item");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // When the element enters the viewport
            entry.target.classList.add("visible");
        } else {
            // When the element leaves the viewport
            entry.target.classList.remove("visible");
        }
    });
}, {
    threshold: 0.2 // Adjust as needed (0 to 1)
});

skillItems.forEach((item) => {
    observer.observe(item);
});
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Use console.log to check if elements are found
    console.log('Mobile Menu Button:', mobileMenuButton);
    console.log('Mobile Menu:', mobileMenu);

    if (mobileMenuButton && mobileMenu) { // Only add listener if both elements exist
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden'); // Toggle the 'hidden' class
        });

        // Optional: Close mobile menu when a link inside it is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden'); // Hide the menu
            });
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.getElementById('hamburger-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Add a console log here to confirm your script is running
    console.log("Script loaded. Hamburger button:", hamburgerButton, "Mobile menu:", mobileMenu);

    if (hamburgerButton && mobileMenu) { // Ensure both elements exist
        hamburgerButton.addEventListener('click', () => {
            // Add a console log here to confirm the click event is firing
            console.log("Hamburger button clicked!");

            // Toggle a class to show/hide the menu
            // 'hidden' is a Tailwind CSS class. Remove it to show, add it to hide.
            mobileMenu.classList.toggle('hidden');
        });
    } else {
        console.error("Hamburger button or mobile menu not found!");
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const projectButtons = document.querySelectorAll('.project-item');
    const mainContentArea = document.getElementById('project-details'); // Assuming you have a div with this ID for your main content

    projectButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 1. Remove active styling from previous active button
            document.querySelector('.active-project-item')?.classList.remove(
                'active-project-item',
                'bg-teal-700/50', 'text-white', 'shadow-lg'
            );
            document.querySelector('.active-project-item')?.querySelector('span')?.classList.remove('text-white'); // Adjust span text
            document.querySelector('.active-project-item')?.querySelector('p')?.classList.remove('text-white/80'); // Adjust p text

            // Re-apply inactive styling to the previously active one
            document.querySelector('.active-project-item')?.classList.add(
                'bg-gray-800/50', 'text-gray-300', 'hover:bg-gray-700/50', 'hover:text-white'
            );
            document.querySelector('.active-project-item')?.querySelector('span')?.classList.add('text-gray-300'); // Adjust span text
            document.querySelector('.active-project-item')?.querySelector('p')?.classList.add('text-gray-400'); // Adjust p text


            // 2. Add active styling to the clicked button
            this.classList.add(
                'active-project-item',
                'bg-teal-700/50', 'text-white', 'shadow-lg'
            );
            this.classList.remove(
                'bg-gray-800/50', 'text-gray-300', 'hover:bg-gray-700/50', 'hover:text-white'
            );
            this.querySelector('span').classList.remove('text-gray-300'); // Adjust span text
            this.querySelector('span').classList.add('text-white');
            this.querySelector('p').classList.remove('text-gray-400'); // Adjust p text
            this.querySelector('p').classList.add('text-white/80');

            // 3. Update the main content area (you'll need to fetch/render content based on the clicked project)
            const projectId = this.dataset.projectId; // Assuming you add data-project-id="clinic" to each button
            // updateMainContent(projectId); // A function you'd write to load project details
        });
    });

    // Optional: Set the first project as active on initial load
    if (projectButtons.length > 0) {
        projectButtons[0].click(); // Simulate a click on the first project
    }
});
