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
  },{id: "nav-publications",
          title: "publications",
          description: "Publications in reverse chronological order. See also my Google Scholar profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Open-source software I develop and contribute to.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Education, experience, and skills.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "I am passionate about teaching. Here are some of my teaching materials.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-aps-dfd-talks-direct-numerical-simulation-of-ventilated-vortex-breakdown",
          title: 'APS DFD talks – “Direct numerical simulation of ventilated vortex breakdown.”',
          description: "",
          section: "News",},{id: "news-talks-in-burgers-symposium-characterizing-numerical-surface-tension-in-the-conservative-volume-of-fluid-method-and-won-the-best-speaker-confetti-ball",
          title: 'Talks in Burgers Symposium – “Characterizing Numerical Surface Tension in the Conservative Volume-of-fluid...',
          description: "",
          section: "News",},{id: "news-talks-in-eccomas-characterizing-numerical-surface-tension-in-the-conservative-volume-of-fluid-method",
          title: 'Talks in ECCOMAS – “Characterizing Numerical Surface Tension in the Conservative Volume-of-fluid Method”...',
          description: "",
          section: "News",},{id: "news-talks-in-efdc-ii-sharp-consistent-and-stable-multiphase-simulation-of-high-density-contrast-flows",
          title: 'Talks in EFDC II – “Sharp, Consistent, and Stable Multiphase Simulation of High-density-contrast...',
          description: "",
          section: "News",},{id: "news-invited-talks-in-marin-cfd-seminar-simulation-of-bubbly-flows-physics-discrete-conservation-laws-and-numerical-artifacts",
          title: 'Invited talks in MARIN CFD seminar – “Simulation of Bubbly Flows – Physics,...',
          description: "",
          section: "News",},{id: "news-talks-in-discovor-numerical-investigation-into-the-multiphase-vortex",
          title: 'Talks in DisCoVor – “Numerical Investigation into the Multiphase Vortex”',
          description: "",
          section: "News",},{id: "news-talks-in-symposium-of-naval-hydrodynamics-sharp-interface-simulations-of-energetic-multiphase-flows-with-large-density-and-viscosity-ratios",
          title: 'Talks in Symposium of Naval Hydrodynamics – “Sharp-interface Simulations of Energetic Multiphase Flows...',
          description: "",
          section: "News",},{id: "news-talks-in-eccomas-wccm-an-entropy-condition-for-consistent-mass-momentum-formulations-with-sharp-interface-multiphase-flow-methods",
          title: 'Talks in ECCOMAS-WCCM – “An Entropy Condition for Consistent Mass-Momentum Formulations with Sharp-interface...',
          description: "",
          section: "News",},{id: "news-talks-in-multiphase-2026-sharp-interface-simulation-of-two-phase-vortices-with-monotonic-momentum-transport-slides",
          title: 'Talks in Multiphase 2026 – “Sharp-interface Simulation of Two-phase Vortices with Monotonic Momentum...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%54.-.%59.%48%75%61%6E%67@%54%55%44%65%6C%66%74.%6E%6C", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/TzuYaoHuang", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/tzuyaohuang", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-8043-6482", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Tzu-Yao-Huang-2/", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=32z2U5IAAAAJ", "_blank");
        },
      },{
        id: 'social-youtube',
        title: 'YouTube',
        section: 'Socials',
        handler: () => {
          window.open("https://youtube.com/@Tzu-YaoHuang-k9v", "_blank");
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
