import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Location } from '@angular/common';

import { SliderComponent, Slide } from '../../shared/ui/slider/slider.component';
import { RevealDirective } from '../../shared/ui/reveal/reveal.directive';

@Component({
  standalone: true,
  imports: [CommonModule, SliderComponent, RevealDirective],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent implements OnInit, OnDestroy {
  slides: Slide[] = [
    { title: 'HealthyGuard', caption: 'Monitoring kvaliteta vazduha • Angular • Charts', image: '/assets/images/HealthyGuard.png' },
    { title: 'AcademiaX', caption: 'Studentski sistem i uloge • Android • Firebase', image: '/assets/images/AcademiaX.png' },
    { title: '.NET Internal Tools', caption: 'Integracije i automatizacija • .NET • API', image: '/assets/images/DotNetProj.png' },
    { title: 'Portfolio System', caption: 'Design System + Glass UI • Tokens • Animations', image: '/assets/images/Portfolio.png' },
    { title: 'Dashboard', caption: 'KPI kartice i filtriranje • RxJS • UX', image: '/assets/images/Dashboard.png' },
    { title: 'Mobile Prototype', caption: 'Auth + Profile flow • Validation • UX', image: '/assets/images/MobilePrototip.png' },
  ];

constructor(private location: Location) {}

 ngOnInit() {
  document.body.classList.add('gallery-mode');
}

ngOnDestroy() {
  document.body.classList.remove('gallery-mode');
}

close() {
  this.location.back();
}
}
