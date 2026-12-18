/* ==========================================================================
   Site content — edit this file to update the website.
   No Figma needed: cards are generated from this data by js/site.js.

   Every card shows one mark on a flat color: a `logo` (a transparent PNG or
   SVG in images/logos/) or an `emoji`. The name is the card's label and tooltip.
   A `theme` sets the color:
     bg  — any CSS background (color or gradient) for the tile
     ink — "light" or "dark" text on that background, used when an experience
           card is open. White text needs a fairly deep color (Meta uses
           #0064E0, not the brighter #0080F9).
   A click on an experience tile turns it over and opens it. The open card
   shows the logo, the `title` and the `description`. An entry can also take:
     wide         — true for a double-wide tile
     roles        — a list of { title, dates, text }, newest first
     businessCard — true opens the card as the back of the Tribe business
                    card (images/tribe-card-back.svg) above the roles
   To add a new company: drop a logo in images/logos/ and add an entry below.
   Set `hidden: true` to keep an entry without showing it.
   Keep /llms.txt (the plain-text summary for AI assistants) in sync.
   ========================================================================== */

window.SITE_DATA = {
  experience: [
    {
      company: "Tribe AI",
      role: "Group Product Manager",
      title: "Group Product Manager @ Tribe AI",
      logo: "images/logos/tribe.svg",
      theme: { bg: "#65D9EE", ink: "dark" },
      wide: true,
      businessCard: true,
      roles: [
        {
          title: "Group Product Manager",
          dates: "Jan 2027 – Present",
          text: "Lead product on Tribe's forward-deployed AI engagements. Take new enterprise programs from the first client problem to AI products in production.",
        },
        {
          title: "Lead Forward Deployed Product Manager",
          dates: "Aug 2025 – Dec 2026",
          text: "Led product for Tribe's largest client program: an AI operating system for one of the largest M&A practices in the US. Designed the AI workflows for diligence review, contract analysis, and document markup. Ran four workstreams and a team of PMs, and set the roadmap with the firm's executive sponsors. Helped hire the leader who took over the program.",
        },
        {
          title: "AI Product Manager",
          dates: "Mar 2024 – Aug 2025",
          text: "Built production AI products for Fortune 1000 enterprises on CEO- and board-level initiatives.",
        },
      ],
    },
    {
      company: "Anthropic",
      role: "MCP Consultant",
      title: "MCP Consultant @ Anthropic",
      logo: "images/logos/anthropic.png",
      theme: { bg: "#FF6719", ink: "dark" },
      description:
        "Built critical infrastructure for Anthropic's MCP offering and co-authored an MCP security guide. Full project details are confidential.",
    },
    {
      company: "Meta",
      role: "Llama API Consultant",
      title: "Llama API Consultant @ Meta",
      logo: "images/logos/meta.png",
      theme: { bg: "#0064E0", ink: "light" },
      description:
        "Led a developer experience and documentation effort for Meta's Llama API, driving improvements that impact millions of developers worldwide. Benchmarked Meta's offering against leading LLM providers to identify and close gaps in usability and onboarding. Provided guidance and team management for technical writers, to ensure those gaps were closed and met high standards.",
    },
    {
      company: "A.Team",
      role: "Product Lead",
      title: "Product Lead @ A.Team",
      logo: "images/logos/ateam.png",
      theme: { bg: "linear-gradient(135deg, #ACE8DB 0%, #EBC8D2 45%, #ABA2EF 100%)", ink: "dark" },
      description:
        "Contract Product Lead for Grindr via A.Team, driving monetization and CX for a platform serving 14M+ users globally. Generated $7M+ in annual subscription revenue with AI-powered features — profile recommendations, curation, in-app image and identity verification — and launched AI content moderation saving $1.2M+ annually.",
    },
    {
      company: "Woebot",
      role: "Senior Product Manager",
      title: "Senior Product Manager, Enterprise Lead @ Woebot Health",
      logo: "images/logos/woebot.png",
      theme: { bg: "#003087", ink: "light" },
      description:
        "Woebot provided chat-based mental health support through a mobile application, serving 1.5M+ users. As Enterprise Lead, generated $5M+ in revenue deploying AI-powered chatbots to health systems and payers, and more than doubled user renewals year over year by building Spotlight, an external analytics product.",
    },
    {
      company: "Amazon",
      role: "Technical Product Manager",
      title: "Technical Product Manager, AWS Infrastructure @ Amazon",
      logo: "images/logos/amazon.png",
      theme: { bg: "#FF9900", ink: "dark" },
      description:
        "Realized $52.5M in savings with ML-powered forecasting for data center build schedules. Drove another $10M in networking cost savings via automated workflows, and led adoption of scheduling platforms used by 5,000+ AWS operations staff worldwide.",
    },
    {
      company: "Nirvana",
      role: "First Product Manager",
      title: "First Product Manager @ Nirvana",
      logo: "images/logos/nirvana.png",
      theme: { bg: "#2C1E45", ink: "light" },
      description:
        "First product-hire at a seed-stage healthcare/fintech startup automating insurance, growing the user base to 7.5K+. Found product-market fit for API products — secured and scaled a $1B+ telehealth partnership and shipped insurance eligibility products driving $4M in ARR.",
    },
    {
      company: "Activant",
      role: "Investor",
      title: "Investor @ Activant",
      logo: "images/logos/activant.png",
      theme: { bg: "#DBDBDB", ink: "dark" },
      description:
        "Developed a proprietary software tool that identified 300+ investment targets, including two of the firm's largest investments for which I later served as Board Observer.",
    },
    {
      company: "Monster Roster",
      role: "Head of Data Science",
      title: "Head of Data Science @ Monster Roster",
      logo: "images/logos/mr.png",
      theme: { bg: "#FFFFFF", ink: "dark" },
      description:
        "Developed and scaled a statistical model for predicting MLB, NFL, and NBA daily fantasy sports scores, achieving a 55% overall win-rate that drove over 5,000 subscriptions and $250,000 in revenue.",
    },
    {
      company: "Harvard",
      role: "Statistics & Astrophysics",
      title: "Statistics & Astrophysics @ Harvard",
      logo: "images/logos/harvard.png",
      theme: { bg: "#A51C30", ink: "light" },
      description: "Bachelor's in Statistics and Astrophysics from Harvard College.",
    },
    {
      company: "OpenAI",
      role: "Consultant",
      title: "Consultant @ OpenAI",
      logo: "images/logos/openai.png",
      theme: { bg: "#FFFFFF", ink: "dark" },
      hidden: true,
      description:
        "Confidential project in progress. Co-authored a <a href='https://cookbook.openai.com/examples/partners/model_selection_guide/model_selection_guide' target='_blank' rel='noopener'><strong>joint model selection guide</strong></a> to help organizations efficiently deploy OpenAI models for real-world business impact.",
    },
    {
      company: "Microsoft",
      role: "Confidential",
      title: "Confidential",
      logo: "images/logos/microsoft.png",
      theme: { bg: "#000000", ink: "light" },
      confidential: true,
      hidden: true,
      description: "Confidential",
    },
  ],

  // Each project opens its own page in projects/<slug>/index.html.
  // Builds get a one-pager; co-authored guides get a reader view that links
  // to the original. Links to other sites (https://...) open in a new tab.
  projects: [
    {
      title: "Form",
      subtitle: "CrossFit training journal",
      href: "projects/form/",
      logo: "images/logos/form-coins.png",
      theme: { bg: "#2C67C8" },
    },
    {
      title: "Forage",
      subtitle: "Personal media library",
      href: "projects/forage/",
      emoji: "🧺",
      theme: { bg: "#141E55" },
    },
    {
      title: "OpenAI Model Selection Guide",
      subtitle: "Co-author",
      href: "projects/openai-model-selection-guide/",
      logo: "images/logos/openai.png",
      theme: { bg: "#1ED760" },
    },
    {
      title: "Securing MCPs for the Autonomous Age",
      subtitle: "Co-author",
      href: "projects/securing-mcps/",
      emoji: "🔒",
      theme: { bg: "#1F1E1D" },
    },
    {
      title: "E Source Resume Screener",
      subtitle: "AI recruitment tool",
      href: "projects/esource-screener/",
      logo: "images/logos/esource.png",
      theme: { bg: "#FFFFFF" },
    },
    {
      title: "SitterBot",
      subtitle: "AI babysitting assistant",
      href: "projects/sitterbot/",
      logo: "images/logos/sitterbot.png",
      theme: { bg: "#E3F4D9" },
    },
  ],

  links: [
    {
      name: "Calendar",
      tagline: "Meet with me!",
      href: "https://www.cal.com/tnoon",
      emoji: "📅",
      theme: { bg: "#22232B", ink: "light" },
    },
    {
      name: "Resume",
      tagline: "The full story",
      href: "https://docs.google.com/document/d/1jG3gnB8IDI4r3-P-LyhkDU0RPgaz2tbSDaJeLnB1c6s/edit?usp=sharing",
      emoji: "📄",
      theme: { bg: "#0F5C4A", ink: "light" },
    },
    {
      name: "LinkedIn",
      tagline: "Let's connect",
      href: "https://www.linkedin.com/in/tnoon",
      logo: "images/logos/linkedin-white.png",
      theme: { bg: "#0A66C2", ink: "light" },
    },
    {
      name: "YouTube",
      tagline: "Personal account",
      href: "https://www.youtube.com/channel/UCqG_H5pwLAxD9Jq0kmthuqw",
      logo: "images/logos/youtube.png",
      theme: { bg: "#CC0000", ink: "light" },
    },
  ],

  // Favorites are the public top-10 lists in Forage (forage.trevornoon.com/favorites).
  interests: [
    // favorites are spread evenly through the photos, every fourth card
    { image: "images/interests/image_7.JPG" },
    { alt: "My top 10 films", href: "https://forage.trevornoon.com/favorites?kind=film", emoji: "🍿", theme: { bg: "#141E55" } },
    { image: "images/interests/image_8.jpeg" },
    { image: "images/interests/image_9.jpeg" },
    { image: "images/interests/image_10.jpeg" },
    { alt: "My top 10 books", href: "https://forage.trevornoon.com/favorites?kind=book", emoji: "📚", theme: { bg: "#141E55" } },
    { image: "images/interests/image_11.jpeg" },
    { image: "images/interests/image_12.jpeg" },
    { image: "images/interests/image_13.jpeg" },
    { alt: "My top 10 newsletters", href: "https://forage.trevornoon.com/favorites?kind=newsletter", emoji: "📰", theme: { bg: "#141E55" } },
    { image: "images/interests/image_14.jpeg" },
    { image: "images/interests/image_15.jpeg" },
    { image: "images/interests/image_16.jpeg" },
  ],
};
