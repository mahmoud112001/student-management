import { Component } from '@angular/core';

interface Project {
  name:        string;
  description: string;
  tags:        string[];
  repo:        string;
  live:        string;
  icon:        string;
  accent:      string;
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
})
export class PortfolioPage {
  readonly projects: Project[] = [
    {
      name:        'JS Game Station',
      description: 'An integrated hub of 4 web games (Hangman, Tic-Tac-Toe, Memory Matrix) built with SOLID design principles, interactive SOLID guide with Chart.js, and a polished landing page.',
      tags:        ['JavaScript', 'SOLID', 'Design Patterns', 'HTML/CSS'],
      repo:        'https://github.com/mahmoud112001/JS-Game-Station',
      live:        'https://mahmoud112001.github.io/JS-Game-Station/landing/index.html',
      icon:        '🎮',
      accent:      'from-primary-600 to-teal-500',
    },
    {
      name:        'JS Basics — 6 Labs',
      description: 'Six hands-on HTML/CSS/JavaScript lab exercises covering DOM manipulation, events, arrays, and OOP fundamentals — ITI Foundation Track deliverable.',
      tags:        ['JavaScript', 'HTML', 'CSS', 'DOM'],
      repo:        'https://github.com/mahmoud112001/BasicJs',
      live:        'https://mahmoud112001.github.io/BasicJs/',
      icon:        '⚡',
      accent:      'from-yellow-500 to-orange-500',
    },
    {
      name:        'Design Patterns — JS',
      description: 'Interactive showcase of GoF design patterns implemented in JavaScript — Singleton, Observer, Factory, Strategy and more, each with live code examples.',
      tags:        ['Design Patterns', 'JavaScript', 'OOP', 'SOLID'],
      repo:        'https://github.com/mahmoud112001/Design_Patterns_JS',
      live:        'https://mahmoud112001.github.io/Design_Patterns_JS/',
      icon:        '◈',
      accent:      'from-purple-600 to-indigo-500',
    },
    {
      name:        'UI/UX Course Project',
      description: 'A collection of polished UI/UX design exercises applying Figma-to-code workflows, responsive layouts, accessibility standards, and modern design systems.',
      tags:        ['UI/UX', 'Figma', 'HTML/CSS', 'SCSS'],
      repo:        'https://github.com/mahmoud112001/UI-UX-Course',
      live:        'https://mahmoud112001.github.io/UI-UX-Course/',
      icon:        '🎨',
      accent:      'from-pink-500 to-rose-500',
    },
  ];
}
