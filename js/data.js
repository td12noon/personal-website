/* ==========================================================================
   Site content — edit this file to update the website.
   No Figma needed: cards are generated from this data by js/site.js.

   Experience / link tiles take a `theme`:
     bg  — any CSS background (color or gradient) for the tile
     ink — "light" or "dark" text on that background. Pick a bg that gives
           the small role text ≥ 4.5:1 contrast (white text needs a fairly deep
           color — e.g. Meta uses #0064E0 rather than the brighter #0080F9)
   Logos are transparent PNGs in images/logos/ (see scripts/extract-logos.py).
   To add a new company: drop a logo in images/logos/ and add an entry below.
   Set `hidden: true` to keep an entry without showing it.
   Keep /llms.txt (the plain-text summary for AI assistants) in sync.
   ========================================================================== */

window.SITE_DATA = {
  experience: [
    {
      company: "Tribe AI",
      featured: true,
      stat: { value: "30+", label: "people across four product pods" },
      role: "Head of Product",
      title: "Head of Product @ Tribe AI",
      logo: "images/logos/tribe.svg",
      theme: { bg: "#65D9EE", ink: "dark" },
      description:
        "Tribe AI designs and builds production AI solutions for Fortune 1000 companies. I lead product for one of Tribe's largest enterprise AI programs, spanning four product pods with 30+ engineers, designers, and data scientists. We are hiring!",
    },
    {
      company: "Anthropic",
      featured: true,
      stat: { value: "MCP", label: "infrastructure and a security guide" },
      role: "MCP Consultant",
      title: "MCP Consultant @ Anthropic",
      logo: "images/logos/anthropic.png",
      theme: { bg: "#FF6719", ink: "dark" },
      description:
        "Built critical infrastructure for Anthropic's MCP offering and co-authored an MCP security guide. Full project details are confidential.",
    },
    {
      company: "Meta",
      featured: true,
      stat: { value: "Millions", label: "of developers on the Llama API" },
      role: "Llama API Consultant",
      title: "Llama API Consultant @ Meta",
      logo: "images/logos/meta.png",
      theme: { bg: "#0064E0", ink: "light" },
      description:
        "Led a developer experience and documentation effort for Meta's Llama API, driving improvements that impact millions of developers worldwide. Benchmarked Meta's offering against leading LLM providers to identify and close gaps in usability and onboarding. Provided guidance and team management for technical writers, to ensure those gaps were closed and met high standards.",
    },
    {
      company: "A.Team",
      featured: true,
      stat: { value: "$7M+", label: "a year from AI features at Grindr" },
      role: "Product Lead",
      title: "Product Lead @ A.Team",
      logo: "images/logos/ateam.png",
      theme: { bg: "linear-gradient(135deg, #ACE8DB 0%, #EBC8D2 45%, #ABA2EF 100%)", ink: "dark" },
      description:
        "Contract Product Lead for Grindr via A.Team, driving monetization and CX for a platform serving 14M+ users globally. Generated $7M+ in annual subscription revenue with AI-powered features — profile recommendations, curation, in-app image and identity verification — and launched AI content moderation saving $1.2M+ annually.",
    },
    {
      company: "Woebot",
      stat: { value: "$5M+", label: "revenue" },
      role: "Senior Product Manager",
      title: "Senior Product Manager, Enterprise Lead @ Woebot Health",
      logo: "images/logos/woebot.png",
      theme: { bg: "#003087", ink: "light" },
      description:
        "Woebot provided chat-based mental health support through a mobile application, serving 1.5M+ users. As Enterprise Lead, generated $5M+ in revenue deploying AI-powered chatbots to health systems and payers, and more than doubled user renewals year over year by building Spotlight, an external analytics product.",
    },
    {
      company: "Amazon",
      featured: true,
      stat: { value: "$52.5M", label: "saved with ML forecasting at AWS" },
      role: "Technical Product Manager",
      title: "Technical Product Manager, AWS Infrastructure @ Amazon",
      logo: "images/logos/amazon.png",
      theme: { bg: "#FF9900", ink: "dark" },
      description:
        "Realized $52.5M in savings with ML-powered forecasting for data center build schedules. Drove another $10M in networking cost savings via automated workflows, and led adoption of scheduling platforms used by 5,000+ AWS operations staff worldwide.",
    },
    {
      company: "Nirvana",
      stat: { value: "$4M", label: "ARR" },
      role: "First Product Manager",
      title: "First Product Manager @ Nirvana",
      logo: "images/logos/nirvana.png",
      theme: { bg: "#2C1E45", ink: "light" },
      description:
        "First product-hire at a seed-stage healthcare/fintech startup automating insurance, growing the user base to 7.5K+. Found product-market fit for API products — secured and scaled a $1B+ telehealth partnership and shipped insurance eligibility products driving $4M in ARR.",
    },
    {
      company: "Activant",
      stat: { value: "300+", label: "targets sourced" },
      role: "Investor",
      title: "Investor @ Activant",
      logo: "images/logos/activant.png",
      theme: { bg: "#DBDBDB", ink: "dark" },
      description:
        "Developed a proprietary software tool that identified 300+ investment targets, including two of the firm's largest investments for which I later served as Board Observer.",
    },
    {
      company: "Monster Roster",
      stat: { value: "55%", label: "win rate" },
      role: "Head of Data Science",
      title: "Head of Data Science @ Monster Roster",
      logo: "images/logos/mr.png",
      theme: { bg: "#FFFFFF", ink: "dark" },
      description:
        "Developed and scaled a statistical model for predicting MLB, NFL, and NBA daily fantasy sports scores, achieving a 55% overall win-rate that drove over 5,000 subscriptions and $250,000 in revenue.",
    },
    {
      company: "Harvard",
      featured: true,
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
  // Builds show as cards with a short looping clip (muted MP4 + poster,
  // ~960x600, under 1 MB). Co-authored guides show as a plain list below.
  projects: [
    {
      kind: "build",
      title: "Forage",
      subtitle: "Personal media library",
      blurb: "Tracks what I'm reading, watching and listening to, and every morning brings back what's worth my time next.",
      href: "projects/forage/",
      image: "images/projects/forage/card.webp",
      video: "images/projects/forage/loop.mp4",
      poster: "images/projects/forage/loop-poster.webp",
    },
    {
      kind: "build",
      title: "Form",
      subtitle: "CrossFit training journal",
      blurb: "Every class and habit adds a token to the day. The tokens stack, and the stacks are my form.",
      href: "projects/form/",
      image: "images/projects/form/card.webp",
      video: "images/projects/form/loop.mp4",
      poster: "images/projects/form/loop-poster.webp",
    },
    {
      kind: "build",
      title: "SitterBot",
      subtitle: "AI babysitting assistant",
      blurb: "Parents tell it about their kids once, and sitters can ask it anything, any time.",
      href: "projects/sitterbot/",
      image: "images/projects/sitterbot.png",
      video: "images/projects/sitterbot/loop.mp4",
      poster: "images/projects/sitterbot/loop-poster.webp",
    },
    {
      kind: "build",
      title: "E Source Resume Screener",
      subtitle: "AI recruitment tool",
      blurb: "Reads every resume against the job, scores it with the evidence attached, and sorts the pile.",
      href: "projects/esource-screener/",
      image: "images/projects/esource.png",
      video: "images/projects/esource/loop.mp4",
      poster: "images/projects/esource/loop-poster.webp",
    },
    {
      kind: "guide",
      title: "OpenAI Model Selection Guide",
      subtitle: "Co-author · OpenAI Cookbook",
      href: "projects/openai-model-selection-guide/",
      image: "images/projects/openai_author.png",
    },
    {
      kind: "guide",
      title: "Securing MCPs for the Autonomous Age",
      subtitle: "Co-author · Tribe AI",
      href: "projects/securing-mcps/",
      image: "images/projects/anthropic_guide.png",
    },
  ],

  // "Now": what I'm up to this month. Update `updated` when you edit it.
  now: {
    updated: "December 2026",
    items: [
      { label: "Building", text: "Forage, my media library. Every morning it brings back what's worth my time next." },
      { label: "Leading", text: "Product for one of Tribe AI's largest enterprise AI programs, across four pods." },
      { label: "Training", text: "Chasing the 1,000 lb club, logged in Form." },
      { label: "Hiring", text: "Tribe AI is hiring. <a href='https://www.cal.com/tnoon' target='_blank' rel='noopener'>Grab time with me</a> if you want to talk." },
    ],
  },

  // Links show as a short list in the sidebar and footer.
  links: [
    {
      name: "Book a meeting",
      tagline: "Meet with me!",
      footerOnly: true, // the hero already has a Book a meeting button
      href: "https://www.cal.com/tnoon",
      logo: "images/logos/calendar.png",
      theme: { bg: "#FFFFFF", ink: "dark" },
    },
    {
      name: "Resume",
      tagline: "The full story",
      href: "https://docs.google.com/document/d/1axLGwBemstmQHP_-UtcZ1BzlMT1qG5wgpcMYeQrzWKI/edit?usp=sharing",
      logo: "images/logos/resume.png",
      theme: { bg: "#FFFFFF", ink: "dark" },
    },
    {
      name: "LinkedIn",
      tagline: "Let's connect",
      href: "https://www.linkedin.com/in/tnoon",
      logo: "images/logos/linkedin.png",
      theme: { bg: "#FFFFFF", ink: "dark" },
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
    { alt: "My top 10 films", href: "https://forage.trevornoon.com/favorites?kind=film", image: "images/interests/favorites/film.webp" },
    { image: "images/interests/image_8.jpeg" },
    { image: "images/interests/image_9.jpeg" },
    { image: "images/interests/image_10.jpeg" },
    { alt: "My top 10 books", href: "https://forage.trevornoon.com/favorites?kind=book", image: "images/interests/favorites/book.webp" },
    { image: "images/interests/image_11.jpeg" },
    { image: "images/interests/image_12.jpeg" },
    { image: "images/interests/image_13.jpeg" },
    { alt: "My top 10 newsletters", href: "https://forage.trevornoon.com/favorites?kind=newsletter", image: "images/interests/favorites/newsletter.webp" },
    { image: "images/interests/image_14.jpeg" },
    { image: "images/interests/image_15.jpeg" },
    { image: "images/interests/image_16.jpeg" },
  ],
};
