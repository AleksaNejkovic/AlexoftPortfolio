import { AfterViewInit, Component, ElementRef, Input, NgZone, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IconComponent } from "../icon/icon.compoment";

@Component({
  selector: 'infinity-slider',
  standalone: true,
  templateUrl: './infinity-slider.component.html',
  styleUrls: ['./infinity-slider.component.scss'],
  imports: [IconComponent],
})
export class InfinitySliderComponent implements AfterViewInit {
  @Input() technologies: string[] = [ 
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

  @ViewChild('wrap', { static: true }) wrap!: ElementRef<HTMLDivElement>;
  @ViewChild('track', { static: true }) track!: ElementRef<HTMLDivElement>;
  @ViewChild('row', { static: false }) row!: ElementRef<HTMLDivElement>;

  paused = false;

  repeats: number[] = [0,1];
  private setWidthPx = 0;
  private x = 0;
  private speed = 60;
  private raf = 0;
  private lastTs = 0;
  private ro?: ResizeObserver;

  constructor(private router: Router, private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      requestAnimationFrame(() => {
        this.recalc();
        this.start();
      });

      this.ro = new ResizeObserver(() => this.recalc());
      this.ro.observe(this.wrap.nativeElement);
    });
  }

  private start() {
    cancelAnimationFrame(this.raf);
    this.lastTs = 0;
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (ts: number) => {
    if (!this.lastTs) this.lastTs = ts;
    const dt = (ts - this.lastTs) / 1000;
    this.lastTs = ts;

    if (!this.paused && this.setWidthPx > 0) {
      this.x -= this.speed * dt;


      if (this.x <= -this.setWidthPx) this.x += this.setWidthPx;

      this.track.nativeElement.style.transform =
        `translate3d(${Math.round(this.x)}px,0,0)`;
    }

    this.raf = requestAnimationFrame(this.tick);
  };

  private recalc(): void {
    const w = this.wrap.nativeElement.clientWidth || window.innerWidth;


    const min = 28, max = 72;
    const t = Math.max(0, Math.min(1, (w - 360) / (1200 - 360)));
    this.speed = min + (max - min) * t;


    requestAnimationFrame(() => {
      const rowEl = this.wrap.nativeElement.querySelector('.row') as HTMLElement | null;
      if (!rowEl) return;

      this.setWidthPx = Math.round(rowEl.getBoundingClientRect().width);


      const needed = this.setWidthPx > 0
        ? Math.ceil((w + this.setWidthPx) / this.setWidthPx) + 1
        : 2;

      const nextRepeats = Array.from({ length: Math.max(2, Math.min(10, needed)) }, (_, i) => i);


      if (nextRepeats.length !== this.repeats.length) {
        this.zone.run(() => (this.repeats = nextRepeats));
      }


      this.x = 0;
      this.track.nativeElement.style.transform = 'translate3d(0,0,0)';
      this.lastTs = 0;
    });
  }

  onPick(tech: string) {
    this.zone.run(() => this.router.navigate(['/projects']));
  }
    onEnter(): void { this.paused = true; }
  onLeave(): void { this.paused = false; }
}
