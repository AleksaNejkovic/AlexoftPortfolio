import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from "../../../shared/ui/icon/icon.compoment";

type FooterLink = { label: string; href: string };

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();


  cta = {
    title: 'Zakažite sastanak već danas',
    subtitle:
      'Zakažite termin sa našim pažljivo odabranim stručnjacima - kad god i gde god vam odgovara!',
    buttonText: 'Zakaži sastanak',
    buttonHref: '/contact',
  };


  contact = {
    phone: { label: '+381600001212', href: 'tel:+381600001212' },
    address: {
      label: 'Aleksandra Medvedeva 20, Niš 18000',
      href: 'https://maps.google.com',
    },
    email: { label: 'alexoft@code.com', href: 'mailto:alexoft@code.com' },
  };


  columns: Array<{ title: string; links: FooterLink[] }> = [
    {
      title: 'Navigate',
      links: [
        { label: 'Usluge', href: '/home' },
        { label: 'Projekti', href: '/projects' },
        { label: 'Discover', href: '#' },

      ],
    },
    {
      title: 'Solution',
      links: [
        { label: 'Kontakt', href: '/contact' },
        { label: 'Tehnologije', href: '/projects' },
        { label: "Ko smo mi?", href: '/about' },

      ],
    },
    {
      title: 'Follow Us',
      links: [
        { label: 'Facebook', href: 'https://www.facebook.com/' },
        { label: 'Instagram', href: 'https://www.instagram.com/' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
      ],
    },
  ];

  legalLinks: FooterLink[] = [

  ];

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
