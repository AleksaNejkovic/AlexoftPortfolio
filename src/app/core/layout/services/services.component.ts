import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../../shared/ui/icon/icon.compoment';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  services = [
    {
      id: 'analytics',
      icon: 'analytics',
      title: 'Data Analitika',
      badge: 'Insights / Charts',
      desc: 'Pretvaramo podatke u jasne uvide — dashboard-i, KPI metrike i automatizovani izveštaji.',
      points: [
        'Dashboard & KPI metrike',
        'Interaktivni grafici i filteri',
        'Automatski izveštaji i export (PDF/Excel)',
      ],
      stack: ['Angular', 'Charts', 'REST API', 'SQL'],
      link: '/projects',
    },
    {
      id: 'mobile',
      icon: 'mobile',
      title: 'Mobilne Aplikacije',
      badge: 'iOS / Android',
      desc: 'Brze i moderne aplikacije sa fokusom na UX i performanse, spremne za rast.',
      points: ['Modern UI + animacije', 'Push notifikacije i auth', 'Offline-first / sync'],
      stack: ['Android', 'Firebase', 'API', 'UI/UX'],
      link: '/projects',
    },
    {
      id: 'tools',
      icon: 'tools',
      title: '.NET Alati',
      badge: 'Backend / Integracije',
      desc: 'Razvijamo interne sisteme, admin panele i integracije koje štede vreme i novac.',
      points: ['CRUD sistemi i admin panel', 'Integracije sa servisima', 'Rate limit, logging, monitoring'],
      stack: ['.NET', 'EF Core', 'SQL', 'Auth'],
      link: '/projects',
    },
  ];
}
