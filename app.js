'use strict';

const projects = [
  {
    title: 'three.js', owner: 'mrdoob', repo: 'three.js', category: 'Graphics', language: 'JavaScript',
    description: 'A widely used 3D library for building animated scenes and interactive experiences in the browser.',
    tags: ['WebGL', '3D', 'Creative coding'], art: 'gfx', mark: '3D'
  },
  {
    title: 'Blender', owner: 'blender', repo: 'blender', category: 'Graphics', language: 'C++',
    description: 'A complete open-source 3D creation suite for modeling, animation, rendering, and more.',
    tags: ['3D', 'Modeling', 'Animation'], art: 'blender', mark: 'B'
  },
  {
    title: 'Godot Demo Projects', owner: 'godotengine', repo: 'godot-demo-projects', category: 'Game development', language: 'GDScript',
    description: 'Small, practical example projects that show how to build games and interactive apps with Godot.',
    tags: ['Games', 'Examples', 'Engine'], art: 'godot', mark: 'G'
  },
  {
    title: 'Bevy', owner: 'bevyengine', repo: 'bevy', category: 'Game development', language: 'Rust',
    description: 'A data-driven game engine built in Rust, with examples that explore its modular ECS approach.',
    tags: ['Rust', 'ECS', 'Games'], art: 'bevy', mark: 'B'
  },
  {
    title: 'raylib', owner: 'raysan5', repo: 'raylib', category: 'Graphics', language: 'C',
    description: 'A simple and approachable library for learning programming through games and graphics.',
    tags: ['C', 'Games', 'Learning'], art: 'raylib', mark: 'r'
  },
  {
    title: 'LearnOpenGL', owner: 'JoeyDeVries', repo: 'LearnOpenGL', category: 'Learning', language: 'C++',
    description: 'A hands-on guide to modern OpenGL, with source examples covering the rendering pipeline.',
    tags: ['OpenGL', 'C++', 'Tutorial'], art: 'learn', mark: 'GL'
  }
];

const gallery = document.querySelector('#gallery');
const filters = document.querySelector('#filters');
const search = document.querySelector('#search');
const count = document.querySelector('#project-count');
const emptyState = document.querySelector('#empty-state');
const categories = ['All', ...new Set(projects.map((project) => project.category))];
let activeCategory = 'All';
let visibleProjects = [...projects];

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderFilters() {
  filters.replaceChildren();
  categories.forEach((category) => {
    const button = makeElement('button', 'filter-button', category);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(category === activeCategory));
    button.addEventListener('click', () => {
      activeCategory = category;
      updateGallery();
    });
    filters.append(button);
  });
}

function makeCard(project) {
  const article = makeElement('article', 'project-card');
  const art = makeElement('div', `art art-${project.art}`);
  art.setAttribute('aria-hidden', 'true');
  art.append(makeElement('span', 'art-mark', project.mark), makeElement('span', 'art-code', project.language));

  const body = makeElement('div', 'card-body');
  const topline = makeElement('div', 'card-topline');
  topline.append(makeElement('span', 'category-label', project.category), makeElement('span', 'owner-label', `@${project.owner}`));
  const title = makeElement('h2', 'card-title', project.title);
  const description = makeElement('p', 'card-description', project.description);
  const tags = makeElement('div', 'tag-list');
  tags.setAttribute('aria-label', 'Project tags');
  project.tags.forEach((tag) => tags.append(makeElement('span', 'tag', tag)));

  const links = makeElement('div', 'card-links');
  const source = makeElement('a', 'source-link', 'Explore source');
  source.href = `https://github.com/${project.owner}/${project.repo}`;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.append(makeElement('span', '', '↗'));
  const fork = makeElement('a', 'fork-link', 'Fork on GitHub');
  fork.href = `https://github.com/${project.owner}/${project.repo}/fork`;
  fork.target = '_blank';
  fork.rel = 'noopener noreferrer';
  fork.append(makeElement('span', '', '↗'));
  links.append(source, fork);

  const clone = makeElement('code', 'clone-command', `git clone https://github.com/${project.owner}/${project.repo}.git`);
  clone.title = `Clone ${project.owner}/${project.repo}`;
  body.append(topline, title, description, tags, links, clone);
  article.append(art, body);
  return article;
}

function updateGallery() {
  const term = search.value.trim().toLowerCase();
  const matches = visibleProjects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const searchable = [project.title, project.owner, project.repo, project.description, project.language, ...project.tags].join(' ').toLowerCase();
    return matchesCategory && searchable.includes(term);
  });
  gallery.replaceChildren(...matches.map(makeCard));
  emptyState.hidden = matches.length > 0;
  count.textContent = `${matches.length} ${matches.length === 1 ? 'project' : 'projects'} in the collection`;
  renderFilters();
}

search.addEventListener('input', updateGallery);
document.querySelector('#shuffle').addEventListener('click', () => {
  visibleProjects = [...visibleProjects].sort(() => Math.random() - 0.5);
  updateGallery();
});
renderFilters();
updateGallery();
