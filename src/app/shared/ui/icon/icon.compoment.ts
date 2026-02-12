import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


export type IconName =
  'stability'| 'rocket' |'engineers' |'design' | 'goal' |'moduls' |'quality' | 'pointer'|'optimization'|'response'|'calendar'|'project'|'dotnet'|'mobile'|'data'|'phone'|'location'|'mail'|'meeting'|'meeting2';


type IconDef =
  | { type: 'svg'; value: string }
  | { type: 'img'; value: string };


const ICON_SIZES = {
  sm: 14,
  md: 18,
  lg: 22,
  xl: 28,
  xxl: 52,
  xxxl: 70
} as const;

type IconSizeToken = keyof typeof ICON_SIZES;
type IconSize = IconSizeToken | number;


const ICONS: Record<IconName, IconDef> = {
    data: {
    type: 'img',
    value: '/assets/images/data.png'
  },
   engineers: {
    type: 'img',
    value: '/assets/images/engineers.png'
  },
   design: {
    type: 'img',
    value: '/assets/images/design.png'
  },
      goal: {
    type: 'img',
    value: '/assets/images/goal.png'
  },
       quality: {
    type: 'img',
    value: '/assets/images/quality.png'
  },
         moduls: {
    type: 'img',
    value: '/assets/images/moduls.png'
  },
     mobile: {
    type: 'img',
    value: '/assets/images/mobile.png'
  },
      pointer: {
    type: 'img',
    value: '/assets/images/pointer.png'
  },
  dotnet:{
    type: 'img',
    value: '/assets/images/dotnet.png'
  },
   project: {
    type: 'img',
    value: '/assets/images/project.png'
  },
   response: {
    type: 'img',
    value: '/assets/images/response.png'
  },
   calendar: {
    type: 'img',
    value: '/assets/images/calendar.png'
  },
  optimization: {
    type: 'img',
    value: '/assets/images/optimization.png'
  },
  stability: {
    type: 'img',
    value: '/assets/images/stability.png'
  },
  rocket: {
    type: 'img',
    value: '/assets/images/rocket.png'
  },
  phone: {
    type: 'img',
    value: '/assets/images/phone.png'
  },
  location: {
    type: 'img',
    value: '/assets/images/location.png'
  },
  mail: {
    type: 'img',
    value: '/assets/images/mail.png'
  }
  ,
  meeting: {
    type: 'img',
    value: '/assets/images/meeting.png'
  }
  ,
  meeting2: {
    type: 'img',
    value: '/assets/images/meeting2.png'
  }
};

@Component({
  selector: 'hg-icon',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './icon.compoment.html',
  styleUrl: './icon.compoment.scss',
})
export class IconComponent {
  @Input() name: IconName = 'rocket';


  @Input() size: IconSize = 'md';

  get icon(): IconDef {
    return ICONS[this.name];
  }

  get px(): number {
    return typeof this.size === 'number'
      ? this.size
      : ICON_SIZES[this.size];
  }
}
