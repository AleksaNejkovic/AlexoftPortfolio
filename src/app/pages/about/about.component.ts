import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfinitySliderComponent } from '../../shared/ui/infinity-slider/infinity-slider.component';
import { IconComponent } from "../../shared/ui/icon/icon.compoment";
import { ScrollHintComponent } from "../../shared/ui/scroll-hint/scroll-hint.component";

type Stat = {
  value: string;
  label: string;
  hint?: string;
  icon: 'exp' | 'mods' | 'quality' | 'goal';
};

type ValueCard = { title: string; desc: string; icon: 'craft' | 'speed' | 'quality' | 'trust' };
type Step = { title: string; desc: string };
type Faq = { q: string; a: string; open?: boolean };

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, InfinitySliderComponent, IconComponent, ScrollHintComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  hero = {
    title: 'O nama',
    subtitle: [
      'Gradimo digitalna rešenja koja su brza, stabilna i lepa — od ideje do produkcije.',
      'Fokus: web aplikacije, interne alatke i analitika.',
    ],
    ctaPrimary: { label: 'Zakaži razgovor', href: '/contact' },
    ctaSecondary: { label: 'Pogledaj usluge', href: '/services' },
  };


  stats: Stat[] = [
    { icon: 'exp', value: '13+ god', label: 'Iskustva u razvoju', hint: 'web + backend + integracije' },
    { icon: 'mods', value: '20+ modula', label: 'Isporučenih funkcionalnosti', hint: 'auth, dashboardi, CRUD, workflow…' },
    { icon: 'quality', value: '99%', label: 'Fokus na kvalitet', hint: 'čist kod, testovi, review' },
    { icon: 'goal', value: '1 cilj', label: 'Vaš rast', hint: 'merljiv napredak i rezultat' },
  ];

  values: ValueCard[] = [
    { icon: 'craft', title: 'Dizajn + funkcija', desc: 'Ne pravimo “samo da radi” — već da izgleda i ponaša se profesionalno.' },
    { icon: 'speed', title: 'Brzina isporuke', desc: 'Iterativno: brzo MVP, pa stabilizacija i upgrade kroz sledeće iteracije.' },
    { icon: 'quality', title: 'Inženjerska disciplina', desc: 'Arhitektura, tipovi, validacije, error handling, logging — sve na mestu.' },
    { icon: 'trust', title: 'Transparentnost', desc: 'Jasan plan, jasni taskovi, realna očekivanja i komunikacija bez magle.' },
  ];

  steps: Step[] = [
    { title: 'Discovery', desc: 'Razumemo cilj, korisnike i tokove. Definišemo scope i prioritete.' },
    { title: 'UI/UX skica', desc: 'Layout, komponente i stil. Brza validacija izgleda i strukture.' },
    { title: 'Razvoj', desc: 'Frontend + backend + integracije. Čist kod, modularno i skalabilno.' },
    { title: 'Test & polish', desc: 'Bug fixing, performance i edge case-ovi. Priprema za produkciju.' },
    { title: 'Launch', desc: 'Deploy, monitoring i stabilizacija. Posle toga iteracije i rast.' },
  ];

  stack = [
    'Angular 17+',
    '.NET / ASP.NET Core',
    'REST API',
    'SQL Server',
    'JWT / Roles',
    'RxJS',
    'SCSS / Design System',
    'CI/CD',
    'Azure DevOps',
    'Logging & Monitoring',
  ];


  focusCards = [
    { title: 'Digitalizacija procesa', desc: 'Od Excel haosa do jasnih tokova, pravila i uloga.' },
    { title: 'Dashboardi i analitika', desc: 'KPI, trendovi, filtriranje i izveštaji — jasno i brzo.' },
    { title: 'Aplikacije za timove', desc: 'Interne alatke koje štede vreme i smanjuju greške.' },
  ];

  missionKpis = [
    { label: 'Kvalitet', value: '99%', note: 'testovi + review + monitoring', kind: 'ring' as const },
    { label: 'Isporuka', value: '1–3 ned', note: 'MVP tipično', kind: 'bar' as const, pct: 72 },
    { label: 'Stabilnost', value: '0 drama', note: 'edge-case i hardening', kind: 'bar' as const, pct: 88 },
  ];

  faqs: Faq[] = [
    {
      q: 'Da li radite samo frontend ili i backend?',
      a: 'Radimo komplet: UI/UX + frontend + backend + baza + integracije. Ako već imate backend, možemo se uklopiti samo na frontend deo.',
      open: true,
    },
    { q: 'Koliko traje izrada MVP verzije?', a: 'Zavisi od scope-a, ali tipično 1–3 nedelje za prvu verziju koja “radi posao”.' },
    { q: 'Kako izgleda saradnja i komunikacija?', a: 'Dogovorimo kanal (Slack/Teams/Email), nedeljni mini status, i board (npr. Azure DevOps).' },
    { q: 'Da li nudite održavanje posle isporuke?', a: 'Da — bug fixing, optimizacija, nove funkcije, monitoring i kontinuirani razvoj.' },
  ];

  toggleFaq(i: number) {
    this.faqs = this.faqs.map((f, idx) => (idx === i ? { ...f, open: !f.open } : f));
  }


  
}
