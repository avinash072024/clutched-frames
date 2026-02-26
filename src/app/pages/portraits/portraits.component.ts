import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-portraits',
  imports: [],
  templateUrl: './portraits.component.html',
  styleUrl: './portraits.component.scss'
})
export class PortraitsComponent {
  themeService = inject(ThemeService);

  portraitPhotos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000', title: 'Studio Focus', category: 'Portraits' },
    { id: 2, url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000', title: 'Street Style', category: 'Culture' },
    { id: 3, url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1400', title: 'Night Life', category: 'Urban' },
    { id: 4, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800', title: 'Executive', category: 'Commercial' },
    { id: 5, url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1100', title: 'Sunsets', category: 'Nature' },
    { id: 6, url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200', title: 'Vibrant', category: 'Portraits' }
  ];
}
