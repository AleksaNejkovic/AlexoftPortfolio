import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  Input,
  OnInit,
} from '@angular/core';

@Component({
  selector: 'app-scroll-hint',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scroll-hint.component.html',
  styleUrl: './scroll-hint.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollHintComponent implements OnInit {
  @Input({ required: true }) target!: string;

  @Input() extraClass = '';
  @Input() scrollOffset = 0;

  @Input() topPx: number | null = null;
  @Input() bottomPx: number | null = 26;

  @Input() ariaLabel = 'Skroluj na sadržaj';

  @Input() autoHideOnScroll = true;
  @Input() hideAfterPx = 40;

  hiddenByScroll = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.syncHiddenFromScroll(); 
  }

  get buttonStyle(): Record<string, string> {
    const style: Record<string, string> = {};
    if (this.topPx !== null) style['top'] = `${this.topPx}px`;
    if (this.bottomPx !== null) style['bottom'] = `${this.bottomPx}px`;
    return style;
  }

  private syncHiddenFromScroll(): void {
    if (!this.autoHideOnScroll) {
      this.hiddenByScroll = false;
      this.cdr.markForCheck();
      return;
    }

    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const next = y > this.hideAfterPx;

    if (next !== this.hiddenByScroll) {
      this.hiddenByScroll = next;
      this.cdr.markForCheck();
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.syncHiddenFromScroll();
  }

  onClick(): void {
    if (this.hiddenByScroll) return;

    const el = document.querySelector(this.target) as HTMLElement | null;
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY + this.scrollOffset;

    window.scrollTo({
      top: Math.max(0, y),
      behavior: 'smooth',
    });
  }
  get classes(): string[] {
  return [this.hiddenByScroll ? 'hidden' : '', this.extraClass].filter(Boolean);
}

}
