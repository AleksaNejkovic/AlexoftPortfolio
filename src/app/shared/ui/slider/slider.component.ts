import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

export type Slide = {
  title: string;
  caption?: string;
  image?: string;
};

@Component({
  standalone: true,
  selector: 'app-slider',
  imports: [CommonModule],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
})
export class SliderComponent implements OnInit, OnDestroy, OnChanges {
  @Input() slides: Slide[] = [];

  @Input() autoplay = true;
  @Input() intervalMs = 3200;
  @Input() pauseOnHover = true;

  index = 0;
  private timerId: number | null = null;
  hovering = false;

  ngOnInit(): void {
    this.syncAutoplay();
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (
      changes['slides'] ||
      changes['autoplay'] ||
      changes['intervalMs'] ||
      changes['pauseOnHover']
    ) {

      if (this.slides?.length) {
        this.index = Math.min(this.index, this.slides.length - 1);
      } else {
        this.index = 0;
      }

      this.syncAutoplay();
    }
  }

  ngOnDestroy(): void {
    this.stop();
  }

  next(): void {
    if (!this.slides?.length) return;
    this.index = (this.index + 1) % this.slides.length;
  }

  prev(): void {
    if (!this.slides?.length) return;
    this.index = (this.index - 1 + this.slides.length) % this.slides.length;
  }

  goTo(i: number): void {
    if (!this.slides?.length) return;
    this.index = Math.max(0, Math.min(i, this.slides.length - 1));
    this.syncAutoplay();
  }

  private syncAutoplay(): void {
    this.stop();

    const canRun =
      this.autoplay &&
      (this.slides?.length ?? 0) > 1 &&
      !(this.pauseOnHover && this.hovering);

    if (!canRun) return;

    this.timerId = window.setInterval(() => {
      if (this.pauseOnHover && this.hovering) return;
      this.next();
    }, this.intervalMs);
  }

  private stop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  onEnter(): void {
    this.hovering = true;
    this.syncAutoplay();
  }

  onLeave(): void {
    this.hovering = false;
    this.syncAutoplay();
  }

  trackByIndex = (i: number) => i;
}
