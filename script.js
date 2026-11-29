
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // PRELOADER
  // ==========================================

  const preloader = document.getElementById("preloader");

  function hidePreloader() {
    preloader?.classList.add("hidden");
  }

  window.addEventListener("load", hidePreloader);

  // Fallback if an external image takes too long to load
  setTimeout(hidePreloader, 2500);


  // ==========================================
  // HEADER SCROLL EFFECT
  // ==========================================

  const header = document.getElementById("siteHeader");

  function updateHeader() {
    header?.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader);
  updateHeader();


  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const navLinks = document.querySelectorAll(
    ".nav-link, .nav-contact"
  );

  function closeMenu() {
    mainNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });


  // ==========================================
  // ACTIVE NAVIGATION
  // ==========================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const standardNavLinks = document.querySelectorAll(
    ".nav-link"
  );

  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          standardNavLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") ===
              `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });


  // ==========================================
  // HERO BACKGROUND SLIDESHOW
  // ==========================================

  const heroSlides = document.querySelectorAll(
    ".hero-slide"
  );

  let currentHeroSlide = 0;

  if (heroSlides.length > 1) {
    setInterval(() => {

      heroSlides[currentHeroSlide].classList.remove(
        "active"
      );

      currentHeroSlide =
        (currentHeroSlide + 1) % heroSlides.length;

      heroSlides[currentHeroSlide].classList.add(
        "active"
      );

    }, 6500);
  }


  // ==========================================
  // SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealElements = document.querySelectorAll(
    ".reveal"
  );

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }

      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // ==========================================
  // INTERACTIVE SERVICES
  // ==========================================

  const services = [
    {
      title: "Event Production",
      description:
        "From concept development to show day, we bring people, production and details together to deliver events that feel seamless and leave a lasting impression."
    },
    {
      title: "Brand Activations",
      description:
        "We create engaging brand experiences that bring products closer to people, encourage interaction and turn audience attention into meaningful connections."
    },
    {
      title: "Conferences & Exhibitions",
      description:
        "From corporate gatherings to large-scale exhibitions, we coordinate the spaces, production and details that make professional events engaging and memorable."
    },
    {
      title: "Creative Design & Styling",
      description:
        "We translate ideas into visual experiences through thoughtful concepts, event styling, creative direction and environments that capture attention."
    },
    {
      title: "Roadshows & Campaigns",
      description:
        "We take brands to the people through coordinated roadshows, field campaigns and engaging activations designed to create visibility and meaningful audience interaction."
    },
    {
      title: "Experiential & Lifestyle",
      description:
        "We create experiences around culture, community, entertainment and lifestyle, bringing people together through moments worth remembering."
    }
  ];

  const serviceButtons = document.querySelectorAll(
    ".service-item"
  );

  const serviceNumber = document.getElementById(
    "serviceNumber"
  );

  const serviceTitle = document.getElementById(
    "serviceTitle"
  );

  const serviceDescription = document.getElementById(
    "serviceDescription"
  );

  serviceButtons.forEach(button => {

    button.addEventListener("click", () => {

      const index = Number(button.dataset.service);
      const service = services[index];

      if (!service) return;

      serviceButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      serviceNumber.textContent = String(
        index + 1
      ).padStart(2, "0");

      serviceTitle.textContent = service.title;

      serviceDescription.textContent =
        service.description;

    });

  });


  // ==========================================
  // PROJECT GALLERY
  // ==========================================

  const projects = [
    {
      title: "REDSAN @30",
      type: "video",
      video:
        "https://drive.google.com/file/d/1zPjBsfZP6HWExbEe10n8hgnfH4VHn9pM/preview"
    },
    {
      title: "MOGO",
      type: "image",
      image:
        "https://drive.google.com/thumbnail?id=1rGuQJUfxPUpAkDvQcJ5BvkeVrZig1rWO&sz=w1200"
    },
    {
      title: "SPIRO E-BIKES",
      type: "image",
      image:
        "https://drive.google.com/thumbnail?id=17JnDNyzOgIuzfYw0zjU8xPL-l-aU-65i&sz=w1200"
    },
    {
      title: "CHAN 2024",
      type: "image",
      image:
        "https://drive.google.com/thumbnail?id=1M1VFWdZApgsFeBFZA7fhfAn8zR3NRHJ_&sz=w1200"
    },
    {
      title: "VAAL ESTATE",
      type: "image",
      image:
        "https://drive.google.com/thumbnail?id=1RVK7U219LjHQgzgMfbXFGBw8o0koKZ_k&sz=w1200"
    },
    {
      title: "PAINT THE RUN",
      type: "image",
      image:
        "https://drive.google.com/thumbnail?id=190JOQPV5PqLHWRl1WgOwIqKYbvrAzeNA&sz=w1200"
    },
    {
      title: "LULU & SHANGA",
      type: "image",
      image:
        "https://drive.google.com/thumbnail?id=1hbxuqt6VMVIYhJQlI86gkgQPsXlauowl&sz=w1200"
    }
  ];


  // ==========================================
  // PROJECT MODAL ELEMENTS
  // ==========================================

  const projectCards = document.querySelectorAll(
    ".project-card"
  );

  const projectModal = document.getElementById(
    "projectModal"
  );

  const modalImage = document.getElementById(
    "modalImage"
  );

  const modalVideo = document.getElementById(
    "modalVideo"
  );

  const modalTitle = document.getElementById(
    "modalTitle"
  );

  const modalCounter = document.getElementById(
    "modalCounter"
  );

  const modalClose = document.getElementById(
    "modalClose"
  );

  const modalPrev = document.getElementById(
    "modalPrev"
  );

  const modalNext = document.getElementById(
    "modalNext"
  );

  let currentProject = 0;


  // ==========================================
  // DISPLAY SELECTED PROJECT
  // ==========================================

  function showProject(index) {

    currentProject =
      (index + projects.length) % projects.length;

    const project = projects[currentProject];

    // Stop any previously playing video
    modalVideo.src = "";
    modalVideo.style.display = "none";

    if (project.type === "video") {

      // REDSAN @30 VIDEO
      modalImage.style.display = "none";

      modalVideo.src = project.video;
      modalVideo.style.display = "block";

    } else {

      // IMAGE PROJECTS
      modalVideo.src = "";
      modalVideo.style.display = "none";

      modalImage.src = project.image;
      modalImage.alt = project.title;
      modalImage.style.display = "block";

    }

    modalTitle.textContent = project.title;

    modalCounter.textContent =
      `${String(currentProject + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  }


  // ==========================================
  // OPEN PROJECT VIEWER
  // ==========================================

  function openProject(index) {

    showProject(index);

    projectModal.classList.add("open");

    projectModal.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.style.overflow = "hidden";

  }


  // ==========================================
  // CLOSE PROJECT VIEWER
  // ==========================================

  function closeProject() {

    projectModal.classList.remove("open");

    projectModal.setAttribute(
      "aria-hidden",
      "true"
    );

    // Stop REDSAN video when closing viewer
    modalVideo.src = "";

    document.body.style.overflow = "";

  }


  // ==========================================
  // PROJECT CARD CLICK EVENTS
  // ==========================================

  projectCards.forEach(card => {

    card.addEventListener("click", event => {

      // Let the embedded REDSAN player receive its own
      // clicks and controls without opening the modal.
      if (event.target.closest("iframe")) {
        return;
      }

      openProject(Number(card.dataset.project));

    });

  });


  // ==========================================
  // PROJECT VIEWER CONTROLS
  // ==========================================

  modalClose?.addEventListener(
    "click",
    closeProject
  );

  modalPrev?.addEventListener("click", () => {
    showProject(currentProject - 1);
  });

  modalNext?.addEventListener("click", () => {
    showProject(currentProject + 1);
  });


  // Close viewer when clicking the dark background
  projectModal?.addEventListener("click", event => {

    if (event.target === projectModal) {
      closeProject();
    }

  });


  // Keyboard controls
  document.addEventListener("keydown", event => {

    if (!projectModal.classList.contains("open")) {
      return;
    }

    if (event.key === "Escape") {
      closeProject();
    }

    if (event.key === "ArrowLeft") {
      showProject(currentProject - 1);
    }

    if (event.key === "ArrowRight") {
      showProject(currentProject + 1);
    }

  });


  // ==========================================
  // CONTACT FORM
  // ==========================================

  // FormSubmit sends completed enquiries to:
  // briefs.experience@gmail.com

  const contactForm = document.getElementById(
    "contactForm"
  );

  const formNote = document.getElementById(
    "formNote"
  );

  const formSubmit = contactForm?.querySelector(
    'button[type="submit"]'
  );

  contactForm?.addEventListener("submit", event => {

    if (!contactForm.reportValidity()) {
      event.preventDefault();
      return;
    }

    formSubmit.disabled = true;

    formSubmit.textContent = "SENDING ENQUIRY...";

    formNote.textContent =
      "Please wait while your enquiry is submitted.";

    // The browser now submits the form directly
    // to FormSubmit. Do not prevent its normal submission.

  });


  // ==========================================
  // FOOTER YEAR
  // ==========================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==========================================
  // IMAGE ERROR HANDLING
  // ==========================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {
      img.classList.add("image-error");
    });

  });

});
