import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ScrollHintComponent } from "../../shared/ui/scroll-hint/scroll-hint.component";

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ScrollHintComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private sanitizer = inject(DomSanitizer);

  status = '';


  private readonly officeLat = 43.3209;
  private readonly officeLon = 21.8958;

  info = {
    brand: 'nightingale',
    title: 'Kontakt',
    text:
      'Piši nam ako imaš pitanja, želiš ponudu ili želiš da čuješ predlog rešenja. Javljamo se brzo i jasno.',
    addressTitle: 'Adresa',
    addressLines: ['Aleksandra Medvedeva 20', '18000 Niš, Srbija'],
    contactTitle: 'Kontakt informacije',
    phone: '+381600001212',
    email: 'hello@alexoft.rs',

    directionsLabel: 'Navigacija',

    directionsHref:
      'https://www.google.com/maps/dir/?api=1&destination=Aleksandra%20Medvedeva%2020%2C%2018000%20Ni%C5%A1',


    mapEmbedUrl: '',
  };


  mapSrc: SafeResourceUrl;

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    jobPosition: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor() {

    this.info.mapEmbedUrl = this.buildOsmEmbed(this.officeLat, this.officeLon, 0.012);
    this.mapSrc = this.sanitizer.bypassSecurityTrustResourceUrl(this.info.mapEmbedUrl);
  }

  touched(name: keyof typeof this.form.controls) {
    const c = this.form.controls[name];
    return c.touched || c.dirty;
  }

  submit() {
    this.status = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status = 'Molim te popuni sva obavezna polja ispravno.';
      return;
    }

    this.status = 'Hvala! Javljamo ti se uskoro.';
    this.form.reset();
  }

  reset() {
    this.form.reset();
    this.status = '';
  }


  private toNum(v: unknown): number {
    const n = Number(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : NaN;
  }

  private buildOsmEmbed(latIn: unknown, lonIn: unknown, zoomBox = 0.01): string {
    const lat = this.toNum(latIn);
    const lon = this.toNum(lonIn);

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      console.error('Invalid coordinates for OSM:', { latIn, lonIn, lat, lon });
      return 'https://www.openstreetmap.org/export/embed.html?layer=mapnik';
    }

    const left = lon - zoomBox;
    const right = lon + zoomBox;
    const top = lat + zoomBox;
    const bottom = lat - zoomBox;


    return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lon}`;
  }
}
