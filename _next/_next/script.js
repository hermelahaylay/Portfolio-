const projectData = {
            folocare: {
              title: "Healthcare",
              dates: "Jan 2024 ",
              description:
                "A comprehensive web-based platform designed to streamline operations for medical clinics, enhancing patient care and administrative efficiency.",
              responsibilities: [
                "Developed and maintained the patient management module, including registration, appointment scheduling, and electronic health records (EHR).",
                "Implemented secure authentication and authorization mechanisms using NextAuth.js, ensuring data privacy and role-based access control.",
                "Designed and integrated RESTful APIs for various functionalities, facilitating seamless data exchange between frontend and backend.",
                "Utilized Next.js for server-side rendering and client-side routing, optimizing performance and user experience.",
                "Managed PostgreSQL database schema and queries, ensuring data integrity and efficient retrieval for complex reports.",
                "Collaborated with a cross-functional team using agile methodologies to deliver features on time and within scope.",
              ],
            },
            cafe: {
              title: "Modern online food ordering system",
              dates: "Oct 2024 - Dec 2024",
              description:
                "A comprehensive, full-stack web application designed to digitalize and streamline core administrative and academic operations for educational institutions, enhancing efficiency and communication.",
              responsibilities: [
                "Built a user-friendly frontend with React, offering a seamless ordering experience for both dine-in and takeout options.",
                "Developed a robust backend using Node.js with Express.js, handling menu management, order processing, and user accounts.",
                "Integrated Stripe API for secure payment processing, supporting credit card payments and order confirmations.",
                "Designed and implemented a real-time order tracking system for cafe staff to manage incoming orders efficiently.",
                "Managed MongoDB database for storing menu items, user profiles, and order history, ensuring scalability and data consistency.",
                "Conducted thorough testing and debugging to ensure the application's stability and reliability.",
              ],
            },
            "School-Management": {
              title: "School Management System",
              dates: "Aug 2024 - Oct 2024",
              description:
                "A comprehensive full-stack system streamlining administrative and academic operations for educational institutions.",
              responsibilities: [
                "Developed a robust PHP backend with RESTful APIs, managing student, staff, and academic data",
                "Engineered an intuitive frontend using React.js, leveraging Redux for state management and Material UI for a responsive interface.",
                "Integrated Redis for caching, significantly enhancing application performance and responsiveness.",
                "Implemented a multi-role authentication and authorization system, securing data access for students, teachers, parents, and administrators.",
                "Integrated Redis for caching frequently accessed data and managing session states, significantly improving application performance and responsiveness.",
                "Designed and managed student enrollment, attendance tracking, grade book management, and report card generation modules.",
                "Ensured a responsive design, providing an optimal experience across desktop and mobile devices.",
              ],
            },
            "Travel-Guidance": {
              title: "Travel Guidance Platform",
              dates: "Jun 2025 - Aug 2025",
              description:
                "A scalable, full-stack platform providing personalized travel planning, discovery, and itinerary management, designed to empower users with comprehensive travel information and seamless booking experiences.",
              responsibilities: [
                "Developed a high-performance backend using Spring Boot, crafting robust RESTful APIs to handle destination search, itinerary creation, user authentication, and third-party service integrations.",
                "Implemented an event-driven architecture leveraging Apache Kafka for asynchronous processing of user actions, notifications, and analytics, ensuring high availability and resilience.",
                "Designed and optimized a relational database schema using MySQL to efficiently store vast amounts of travel data, including destinations, user preferences, reviews, and bookings.",
                "Containerized the entire application using Docker, facilitating consistent development, testing, and deployment workflows across different environments.",
                "Integrated interactive map functionalities and external APIs for real-time weather updates, flight information, and accommodation bookings.",
                "Created a sophisticated recommendation engine that suggests personalized itineraries, points of interest, and activities based on user profiles and travel history.",
                
          ],
        },
      };

      const experienceButtons = document.querySelectorAll(".experience-button");
      const projectDetailsContainer =
        document.getElementById("project-details");

      function displayProjectDetails(projectKey) {
        const project = projectData[projectKey];
        if (!project) return;

        projectDetailsContainer.innerHTML = `
          <h3 class="text-3xl font-bold text-teal-400 mb-4">${project.title}</h3>
          <p class="text-gray-400 text-lg mb-4">${project.dates}</p>
          <p class="text-gray-300 leading-relaxed mb-6">${project.description}</p>
          <ul class="list-disc list-inside space-y-3 text-gray-300">
            ${project.responsibilities
              .map(
                (responsibility) =>
                  `<li><span class="font-semibold text-teal-300 mr-2">&bull;</span>${responsibility}</li>`
              )
              .join("")}
          </ul>
        `;
      }

      function setActiveButton(activeButton) {
        experienceButtons.forEach((button) => {
          button.classList.remove("active", "bg-teal-700/20", "shadow-lg", "shadow-teal-700/20");
          button.querySelector(".active-button-gradient").classList.add("opacity-0"); // Hide gradient
          button.querySelector("p:first-of-type").classList.replace("text-teal-300", "text-gray-400"); // Title color
          button.querySelector("svg").classList.replace("text-teal-300", "text-gray-400"); // SVG color
          button.classList.add("hover:bg-gray-800/40"); // Ensure hover state
        });

        activeButton.classList.add("active", "bg-teal-700/20", "shadow-lg", "shadow-teal-700/20");
        activeButton.querySelector(".active-button-gradient").classList.remove("opacity-0"); // Show gradient
        activeButton.querySelector("p:first-of-type").classList.replace("text-gray-400", "text-teal-300"); // Title color
        activeButton.querySelector("svg").classList.replace("text-gray-400", "text-teal-300"); // SVG color
        activeButton.classList.remove("hover:bg-gray-800/40"); // Remove hover state for active
      }

      // Add event listeners to buttons
      experienceButtons.forEach((button) => {
        button.addEventListener("click", () => {
          const projectKey = button.dataset.project;
          setActiveButton(button);
          displayProjectDetails(projectKey);
        });
      });

      // Initialize with the first project's details
      const initialProjectButton = document.querySelector(
        '.experience-button[data-project="folocare"]'
      );
      if (initialProjectButton) {
        setActiveButton(initialProjectButton);
        displayProjectDetails(initialProjectButton.dataset.project);
      }
    