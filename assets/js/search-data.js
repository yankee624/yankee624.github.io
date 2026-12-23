// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "projects-foreanchor-display-time-perception-for-virtual-content-overlay",
          title: 'ForeAnchor: Display-Time Perception for Virtual Content Overlay',
          description: "Display-time perception for virtual content overlay in XR",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_foreanchor/";
            },},{id: "projects-worldkeep-real-time-persistent-6d-object-tracking-for-mobile-xr",
          title: 'WorldKeep: Real-Time Persistent 6D Object Tracking for Mobile XR',
          description: "Real-time persistent 6D object tracking for mobile XR",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_worldkeep/";
            },},{id: "projects-dike-memory-centric-goodput-optimized-serving-of-agentic-workflows-on-mobile-socs",
          title: 'Dike: Memory-Centric, Goodput-Optimized Serving of Agentic Workflows on Mobile SoCs',
          description: "Memory-centric, goodput-optimized serving of agentic workflows on mobile SoCs",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_dike/";
            },},{id: "projects-design-guidelines-for-continuous-vision-ai-cvai",
          title: 'Design Guidelines for Continuous Vision AI (CVAI)',
          description: "Taxonomy of pain points and design guidelines for CVAI pipelines",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_cvai/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/yankee624", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kichang-yang-b26655204", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=LrAIc9gAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
