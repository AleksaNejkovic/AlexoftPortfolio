import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModalComponent } from '../../shared/ui/modal/modal.component';
import { RevealDirective } from '../../shared/ui/reveal/reveal.directive';

type ProjectCat = 'web' | 'mobile' | 'tools';

type Project = {
  title: string;
  desc: string;
  kpi: string;
  cat: ProjectCat;
  tags: string[];
  stack: string[];
  goal: string;
  results: string[];
  featured?: boolean;
  links?: { demo?: string; repo?: string; case?: string };
};

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ModalComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  filter: 'all' | ProjectCat = 'all';
  selected: Project | null = null;
  query = '';

  projects: Project[] = [
    {
      title: 'HealthyGuard - Monitoring kvaliteta vazduha',
      desc: 'SPA aplikacija za praćenje kvaliteta vazduha: mapa, gradovi, trendovi i izveštaji. Fokus na UX, dark/light temu i vizualizacije.',
      kpi: 'Angular • Charts',
      cat: 'web',
      tags: ['Angular', 'Leaflet', 'Charts', 'Dark/Light', 'UX'],
      stack: ['Angular 17', 'TypeScript', 'Leaflet', 'REST API', 'Chart viz'],
      goal: 'Napraviti moderno rešenje za praćenje AQI vrednosti sa mapom, filtriranjem, animacijama i stabilnim UX-om.',
      results: [
        'Implementirana mapa sa markerima i nivoima (Good/Moderate/Unhealthy).',
        'Dark/Light tema sa tokenizovanim varijablama i smooth prelazima.',
        'Komponente organizovane kao standalone (skalabilno i čisto).'
      ],
      featured: true
    },
    {
      title: 'AcademiaX - Studentski sistem i uloge',
      desc: 'Aplikacija sa ulogama (Admin/Profesor/Student): prijave ispita, materijali, notifikacije i upravljanje podacima. Fokus na pravilne modele i protok informacija.',
      kpi: 'Android • Firebase',
      cat: 'mobile',
      tags: ['Android', 'Firebase', 'Room', 'Firestore', 'Roles'],
      stack: ['Java', 'Firebase Auth', 'Firestore', 'Room', 'Material UI'],
      goal: 'Obezbediti kompletan studentski flow: od autentifikacije i rola do prijave ispita i evidencije.',
      results: [
        'Odvojeni moduli po ulozi + jasno definisani modeli.',
        'Stabilan CRUD nad materijalima i ispitima.',
        'Konzistentan UI i validacije kroz forme.'
      ],
      featured: true
    },
    {
      title: '.NET Internal Tools - Integracije i automatizacija',
      desc: 'Set malih internih alata: API integracije, filtriranje po rolama, autorizacija po entitetima i rate-limiting middleware.',
      kpi: '.NET • API',
      cat: 'tools',
      tags: ['.NET', 'Middleware', 'AuthZ', 'Rate Limit', 'Clean Code'],
      stack: ['.NET 8', 'C#', 'Web API', 'JWT/Auth', 'EF Core'],
      goal: 'Ubrzati interne procese kroz stabilne API-je, kontrolu pristupa i zaštitu od zloupotrebe.',
      results: [
        'Autorizacija refaktorisana u centralni servis.',
        'Rate limiting uveden na nivou middleware-a.',
        'Stabilan pattern za filtriranje podataka po ulogovanom korisniku.'
      ]
    },

    {
      title: 'Portfolio - Design System + Glass UI',
      desc: 'UI sistem sa tokenima (card/bg/border), glass efektima, animacijama i reusable komponentama. Fokus na vizuelni identitet i performanse.',
      kpi: 'UI • Design',
      cat: 'web',
      tags: ['Design System', 'Glassmorphism', 'Tokens', 'Animations'],
      stack: ['Angular', 'SCSS', 'CSS vars', 'Reusable UI'],
      goal: 'Napraviti konzistentan vizuelni identitet kroz reusable komponente i stabilne varijable.',
      results: [
        'Uvedeni globalni tokeni za boje, shadow i border.',
        'Konzistentan grid i spacing na svim stranicama.',
        'Komponente spremne za brzo proširenje.'
      ]
    },
    {
      title: 'Dashboard - KPI kartice i filtriranje',
      desc: 'Admin dashboard sa KPI karticama, filtriranjem i prikazima podataka. Cilj: brzo snalaženje i fokus na ključne metrike.',
      kpi: 'KPI • Filters',
      cat: 'web',
      tags: ['KPI', 'Filters', 'UX', 'Components'],
      stack: ['Angular', 'RxJS', 'SCSS', 'API'],
      goal: 'Iscrtati metrike i omogućiti filtriranje bez gubitka performansi.',
      results: [
        'Optimizovana promena filtera (bez flicker-a).',
        'Jasne komponente: card, chip, modal.',
        'Dobijena skalabilna struktura.'
      ]
    },
    {
      title: 'Mobile Prototype - UI flow (Auth + Profile)',
      desc: 'Prototip mobile flow-a: login/register, profil, validacije i osnovne liste. Fokus na UX, nav flow i error handling.',
      kpi: 'Mobile • UX',
      cat: 'mobile',
      tags: ['Auth', 'Forms', 'UX', 'Validation'],
      stack: ['Android', 'Material', 'Validation', 'Navigation'],
      goal: 'Definisati clean i brz flow sa jasnim validacijama i dobrim UX-om.',
      results: [
        'Smanjeno trenje u flow-u (jasne poruke i stanja).',
        'Forme sa validacijom i preglednim UI feedback-om.',
        'Pripremljena struktura za backend integraciju.'
      ]
    }
  ];

  setFilter(f: 'all' | ProjectCat) { this.filter = f; }

  labelCat(c: ProjectCat): string {
    return c === 'web' ? 'Web' : c === 'mobile' ? 'Mobile' : 'Tools';
  }

  countBy(c: ProjectCat): number {
    return this.projects.filter(p => p.cat === c).length;
  }

  featured(): Project[] {
    return this.projects.filter(p => !!p.featured).slice(0, 2);
  }

  filtered(): Project[] {
    const q = this.query.trim().toLowerCase();

    const base = this.filter === 'all'
      ? this.projects
      : this.projects.filter(p => p.cat === this.filter);

    if (!q) return base;

    return base.filter(p => {
      const hay = [
        p.title,
        p.desc,
        p.kpi,
        p.cat,
        ...p.tags,
        ...p.stack,
        p.goal,
        ...(p.results ?? [])
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  open(p: Project) { this.selected = p; }
  baseCount(): number {

  return this.filter === 'all'
    ? this.projects.length
    : this.projects.filter(p => p.cat === this.filter).length;
}

filteredRatioPercent(): number {
  const base = this.baseCount();
  if (!base) return 0;
  return Math.round((this.filtered().length / base) * 100);
}

pctBy(c: ProjectCat): number {
  const total = this.projects.length || 1;
  return Math.round((this.countBy(c) / total) * 100);
}
}
