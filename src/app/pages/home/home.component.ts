import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServicesComponent } from '../../core/layout/services/services.component';
import { ScrollHintComponent } from "../../shared/ui/scroll-hint/scroll-hint.component";

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, RouterLink, ServicesComponent, ScrollHintComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {

  services = [
    {
      title: 'Data Analitika',
      desc: 'Generišemo uvide i merenja\nuz moćne grafike i\nanalize',
      icon: 'analytics',
    },
    {
      title: 'Mobilne Aplikacije',
      desc: 'Razvijamo brze i moderne\naplikacije za iOS i Android.',
      icon: 'rocket',
    },
    {
      title: '.NET Alati',
      desc: 'Izrađujemo interne alate i\nintegracije uz stabilan\n.NET.',
      icon: 'tools',
    },
  ];
}
