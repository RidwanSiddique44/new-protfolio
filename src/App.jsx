import { useState } from "react";

const projects = [
  {
    title: "Integrative Taxonomy of Gobiid Fishes",
    desc: "PhD project combining morphological analysis, COI molecular barcoding, and habitat preference studies of gobiid fishes (Family: Gobiidae) along the southeastern coast of Bangladesh.",
    tags: ["Molecular Barcoding", "Taxonomy", "COI Gene"],
  },
  {
    title: "Marine Heatwave Trends, Northern Bay of Bengal",
    desc: "Spatiotemporal analysis of marine heatwaves and phytoplankton productivity (2015–2025) using NOAA OISST data and the heatwaveR package in R.",
    tags: ["R / heatwaveR", "Remote Sensing", "Oceanography"],
  },
  {
    title: "Length-Weight Relationships in Marine Fishes",
    desc: "Fisheries biology dataset analyzing length-weight relationships across six marine fish species from the Chittagong coast.",
    tags: ["Fisheries Biology", "Statistics", "R"],
  },
];

const skills = [
  "R (vegan, heatwaveR, mgcv)",
  "QGIS",
  "SeaDAS / ODV",
  "Molecular Phylogenetics",
  "DNA Barcoding (COI/16S)",
  "Species Delimitation (ASAP, ABGD, GMYC)",
  "Scientific Writing",
  "Statistical Analysis",
];

const nav = ["About", "Research", "Skills", "Contact"];

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* Navbar */}
      <div className="navbar bg-base-100/80 backdrop-blur sticky top-0 z-50 border-b border-base-300 px-4 lg:px-12">
        <div className="flex-1">
          <a href="#" className="text-xl font-bold tracking-tight">
            Ridwan <span className="text-primary">Siddique</span>
          </a>
        </div>
        <div className="hidden md:flex gap-6 flex-none">
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="link link-hover font-medium">
              {item}
            </a>
          ))}
        </div>
        <div className="md:hidden flex-none">
          <button className="btn btn-square btn-ghost" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden flex flex-col bg-base-200 p-4 gap-2">
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="link link-hover">
              {item}
            </a>
          ))}
        </div>
      )}

      {/* Hero */}
      <section className="hero min-h-[85vh] bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
        <div className="hero-content flex-col lg:flex-row-reverse gap-12 px-6">
          <div className="avatar">
            <div className="w-56 lg:w-72 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
              <img src= "https://i.ibb.co.com/DHNSGLVp/Ridwan-Ahmed-Siddique.jpg" alt="Ridwan-Ahmed-Siddique" border="0" />
            </div>
          </div>
          <div className="max-w-xl">
            <p className="badge badge-primary badge-outline mb-3">Marine Science Researcher · Marine Biology</p>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Hi, I'm Ridwan Siddique
            </h1>
            <p className="py-5 text-base-content/70 text-lg">
              Marine biologist and researcher at the Institute of Marine Sciences,
              University of Chittagong, studying gobiid fish taxonomy, molecular barcoding,
              and coastal biodiversity along Bangladesh's southeastern coast.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-primary">Get in touch</a>
              <a href="#research" className="btn btn-outline">View Research</a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 lg:px-24 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">About Me</h2>
        <div className="divider w-24 before:bg-primary after:bg-primary mt-0"></div>
        <p className="text-base-content/70 leading-relaxed text-lg">
          I'm an early-stage researcher in the Institute of Marine Sciences at the University
          of Chittagong, supervised by Dr. SM Sharifuzzaman at the Institute of Marine
          Sciences. My doctoral work focuses on the integrative taxonomy of gobiid fishes,
          combining morphological methods, COI molecular barcoding, and habitat preference
          analysis. I'm broadly interested in coastal biodiversity, oceanography, and marine
          heatwave research across the Chittagong coast, Cox's Bazar, and St. Martin's Island.
        </p>
      </section>

      {/* Research */}
      <section id="research" className="py-20 px-6 lg:px-24 bg-base-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Research & Projects</h2>
          <div className="divider w-24 before:bg-primary after:bg-primary mt-0 mb-10"></div>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.title} className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow border border-base-300">
                <div className="card-body">
                  <h3 className="card-title text-lg">{p.title}</h3>
                  <p className="text-base-content/70 text-sm">{p.desc}</p>
                  <div className="card-actions flex-wrap mt-3">
                    {p.tags.map((t) => (
                      <span key={t} className="badge badge-secondary badge-outline">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6 lg:px-24 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">Skills & Tools</h2>
        <div className="divider w-24 before:bg-primary after:bg-primary mt-0 mb-10"></div>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s} className="badge badge-lg badge-primary badge-outline p-4">{s}</span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 lg:px-24 bg-base-200">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-2">Get In Touch</h2>
          <div className="divider w-24 before:bg-primary after:bg-primary mx-auto mt-0 mb-8"></div>
          <p className="text-base-content/70 mb-8">
            Interested in collaboration, marine research, or just want to connect?
            Reach out below.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="mailto:your.email@example.com" className="btn btn-primary">Email Me</a>
            <a
              href="https://www.linkedin.com/in/ridwan-ahmed-siddique"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer footer-center p-6 bg-base-300 text-base-content/70">
        <p>© {new Date().getFullYear()} Ridwan Ahmed Siddique — Built with React, Tailwind & DaisyUI</p>
      </footer>
    </div>
  );
}