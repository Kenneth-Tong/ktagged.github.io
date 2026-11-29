// ====== EDIT THIS FILE TO CUSTOMIZE YOUR SITE ======
window.SITE = {
  name: "Your Name Photography",
  email: "hello@example.com",
  // Paste your Formspree URL here (https://formspree.io) so requests land in your inbox.
  // Leave blank and the form opens an email draft instead.
  formEndpoint: "",
  packages: [
    { id: "headshots",  label: "Headshots",  price: "$150", time: "30 min · 3 edited photos", blurb: "Clean, confident photos for LinkedIn, resumes and teams." },
    { id: "portraits",  label: "Portraits",  price: "$250", time: "60 min · 10 edited photos", blurb: "Individuals, couples and families, indoors or on location." },
    { id: "groups",     label: "Groups",     price: "$300", time: "60 min · 15 edited photos", blurb: "Teams, clubs and family gatherings, posed and candid." },
    { id: "events",     label: "Events",     price: "$400", time: "2 hrs · 50+ edited photos", blurb: "Parties, performances and corporate events." },
    { id: "graduation", label: "Graduation", price: "$200", time: "45 min · 12 edited photos", blurb: "Cap-and-gown portraits, on campus or in studio." }
  ],
  // To add photos: put image files in images/<collection id>/ then list the file names below.
  collections: [
    { id: "spring-headshots", title: "Spring Headshots", category: "headshots", date: "2026", blurb: "A day of team headshots in soft window light.", photos: [] },
    { id: "city-portraits",   title: "City Portraits",   category: "portraits", date: "2026", blurb: "Portraits around downtown at golden hour.", photos: [] },
    { id: "class-of-2026",    title: "Class of 2026",    category: "graduation", date: "2026", blurb: "Graduates celebrating on campus.", photos: [] },
    { id: "gala-night",       title: "Gala Night",       category: "events", date: "2026", blurb: "An evening fundraiser, start to finish.", photos: [] },
    { id: "family-reunion",   title: "Family Reunion",   category: "groups", date: "2025", blurb: "Four generations, one lawn.", photos: [] }
  ]
};
