const projects = [
  {
    title: "Brand Identity Design",
    description:
      "Created complete visual identity concepts for small businesses, including logo direction, color palettes, typography choices, and reusable brand style elements.",
  },
  {
    title: "Social Media Campaign Graphics",
    description:
      "Designed promotional posts, story layouts, and ad creatives for digital campaigns with a focus on clean composition, readable messaging, and consistent brand presentation.",
  },
  {
    title: "Digital Marketing Banners",
    description:
      "Produced web banners and online advertising graphics for product launches, service promotions, seasonal offers, and business announcements.",
  },
  {
    title: "Print Design Materials",
    description:
      "Prepared professional flyers, brochures, business cards, posters, and other print-ready layouts for client marketing and business communication needs.",
  },
];

const services = [
  "Logo and brand identity design",
  "Social media post design",
  "Digital ads and web banners",
  "Flyers, brochures, and posters",
  "Business card and stationery design",
  "Creative layout and visual content design",
];

export default function Home() {
  return (
    <main className="page">
      <section className="portfolio">
        <header className="hero">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h1>Muhammad Faisal Hayat</h1>
            <p className="intro">
              Graphic and Digital Designer creating professional visual content
              for brands, social media, digital marketing, and print materials.
            </p>
          </div>

          <div className="contact-card">
            <h2>Contact Details</h2>
            <div className="contact-list">
              <p>
                <span>Name</span>
                Muhammad Faisal Hayat
              </p>
              <p>
                <span>Email</span>
                muhammadfaisal147147147@gmail.com
              </p>
              <p>
                <span>Phone</span>
                +92 300 0088841
              </p>
              <p>
                <span>Field</span>
                Graphic and Digital Designer
              </p>
            </div>
          </div>
        </header>

        <div className="content-grid">
          <section className="about-column">
            <div>
              <h2>About Me</h2>
              <p>
                I am Muhammad Faisal Hayat, a graphic and digital designer
                focused on creating clear, modern, and useful design work for
                businesses and individual clients. My work includes branding,
                social media graphics, marketing visuals, and print-ready design
                materials.
              </p>
            </div>

            <div>
              <h2>Services</h2>
              <ul className="services">
                {services.map((service) => (
                  <li key={service}>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h2>Selected Projects</h2>
            <div className="projects">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
