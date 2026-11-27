const content = window.PORTFOLIO_CONTENT || {};

document.getElementById("site-title").textContent = content.title || "Eduzz Tools";
document.getElementById("author-name").textContent = content.author || "Lorenzo Berto";
document.title = content.title || "Eduzz Tools";

const sectionsEl = document.getElementById("site-sections");

function addTextSection(section) {
  const element = document.createElement("section");
  element.className = "content-section";

  if (section.heading) {
    const heading = document.createElement("h2");
    heading.textContent = section.heading;
    element.appendChild(heading);
  }

  for (const text of section.paragraphs || []) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    element.appendChild(paragraph);
  }

  sectionsEl.appendChild(element);
}

function addProjectsSection(section) {
  const element = document.createElement("section");
  element.className = "content-section";

  if (section.heading) {
    const heading = document.createElement("h2");
    heading.textContent = section.heading;
    element.appendChild(heading);
  }

  const grid = document.createElement("div");
  grid.className = "projects-grid";

  for (const project of section.items || []) {
    const card = document.createElement("article");
    card.className = "project-card";

    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.imageAlt || `${project.title || "Project"} preview`;
      image.loading = "lazy";
      card.appendChild(image);
    }

    const body = document.createElement("div");
    body.className = "project-card-body";

    const title = document.createElement("h3");
    title.textContent = project.title || "Project";
    body.appendChild(title);

    if (project.description) {
      const description = document.createElement("p");
      description.textContent = project.description;
      body.appendChild(description);
    }

    if (project.url && /^https?:\/\//i.test(project.url)) {
      const link = document.createElement("a");
      link.href = project.url;
      link.textContent = project.linkText || "View project";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      body.appendChild(link);
    }

    card.appendChild(body);
    grid.appendChild(card);
  }

  element.appendChild(grid);
  sectionsEl.appendChild(element);
}

for (const section of content.sections || []) {
  if (section.type === "text") addTextSection(section);
  if (section.type === "projects") addProjectsSection(section);
}
