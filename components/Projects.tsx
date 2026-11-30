
"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

type Category = "Branding" | "Advertising" | "Social";

interface Project {
  title: string;
  category: Category;
  year: string;
  blurb: string;
  image: string;
  tags: string[];
  alt: string;
  url: string;
}

const projects: Project[] = [
  {
    title: "Little Angels Institute",
    category: "Social",
    year: "2026",
    blurb:
      "An educational promotional design created for Little Angels Institute, featuring a vibrant color palette, institutional branding and clear visual hierarchy.",
    image: "/project-images/ad.png",
    alt: "Little Angels Institute promotional design",
    tags: ["Graphic Design", "Typography", "Layout"],
    url: "https://drive.google.com/drive/folders/1xOYZkhM8p12XeDdTES1b1rXfFKmo6zxA?usp=sharing",
  },
  {
    title: "Brand Identity – Business Card",
    category: "Branding",
    year: "2026",
    blurb:
      "A minimalist business card concept featuring monochromatic Japanese-inspired artwork, elegant typography and a sophisticated layout.",
    image: "/project-images/business-card.png",
    alt: "Minimalist monochrome business card design",
    tags: ["Brand Identity", "Business Card", "Typography"],
    url: "https://drive.google.com/drive/folders/15pm6SPgyldTlMExaI1kG05BscAbsMjuJ?usp=sharing",
  },
  {
    title: "Aloe Vera Product Campaign",
    category: "Advertising",
    year: "2026",
    blurb:
      "A vibrant product advertisement for Aloe Vera Blueberry Facewash, combining product presentation, fruit imagery and promotional elements.",
    image: "/project-images/product.png",
    alt: "Aloe Vera Blueberry Facewash advertisement",
    tags: ["Product Design", "Advertisement", "Composition"],
    url: "https://drive.google.com/drive/folders/1r5lAuVL-Aj6U7QH6mnkBkoaZL5vXLzpa?usp=sharing",
  },
  {
    title: "Fashion Collection Campaign",
    category: "Advertising",
    year: "2026",
    blurb:
      "A fashion promotional advertisement using a soft pink aesthetic, product photography and bold promotional typography.",
    image: "/project-images/sm-post.png",
    alt: "Fashion collection promotional advertisement",
    tags: ["Advertising", "Fashion", "Art Direction"],
    url: "https://drive.google.com/drive/folders/1A5MzkwxpVYG1Vf4vNu7_bJ5X9LkwIbRQ?usp=sharing",
  },
];

const filters: ("All" | Category)[] = [
  "All",
  "Branding",
  "Advertising",
  "Social",
];

export default function Projects() {
  const [active, setActive] = useState<"All" | Category>("All");

  const shown = projects.filter(
    (project) =>
      active === "All" || project.category === active
  );

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      {/* Section Heading */}
      <Reveal>
        <h2 className="text-center font-display text-5xl font-extrabold text-mauve dark:text-white">
          Creative{" "}
          <span className="font-script font-normal text-rose">
            projects
          </span>{" "}
          ✨
        </h2>

        <p className="mt-3 text-center font-hand text-2xl text-berry dark:text-bubble">
          a little collection of things i've created
        </p>
      </Reveal>

      {/* Category Filters */}
      <Reveal delay={100}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                active === filter
                  ? "border-berry bg-rose text-white shadow-cute dark:border-bubble dark:shadow-cuteDark"
                  : "border-petal bg-white/80 text-berry hover:border-rose dark:border-mauve dark:bg-grape dark:text-bubble"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Projects Grid */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {shown.map((project, index) => (
          <Reveal key={project.title} delay={index * 100}>
            <article
              className="group overflow-hidden rounded-[2rem] border-2 border-rose bg-white/90 shadow-cute transition-all duration-300 hover:-translate-y-2 dark:border-berry dark:bg-grape/90 dark:shadow-cuteDark"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-blush">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 550px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Category Badge */}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-berry shadow-md backdrop-blur-sm">
                  {project.category}
                </span>

                {/* Year */}
                <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-4 py-1 font-hand text-lg text-berry shadow-md">
                  {project.year}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-mauve dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-mauve/80 dark:text-petal/80">
                  {project.blurb}
                </p>

                {/* Project Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blush px-3 py-1 text-xs font-semibold text-berry dark:bg-mauve dark:text-petal"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Bottom Decoration - Clickable Project Link */}
                <div className="mt-6 flex items-center justify-between border-t border-petal pt-4 dark:border-mauve">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Preview ${project.title}`}
                    className="text-sm font-bold text-berry dark:text-bubble"
                  >
                    Project Preview
                  </a>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} preview`}
                    className="text-xl text-rose transition-transform duration-300 group-hover:translate-x-2 dark:text-bubble"
                  >
                    →
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
