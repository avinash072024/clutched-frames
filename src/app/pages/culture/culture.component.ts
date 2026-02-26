import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-culture',
  imports: [],
  templateUrl: './culture.component.html',
  styleUrl: './culture.component.scss'
})
export class CultureComponent {
  themeService = inject(ThemeService);

  culturePhotos = [
  { 
    id: 1, 
    url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1000&auto=format&fit=crop', 
    title: 'Venetian Spirits', 
    category: 'Architecture',
    location: 'Italy'
  },
  { 
    id: 2, 
    url: 'https://images.unsplash.com/photo-1528164344705-47542687990d?q=80&w=1200&auto=format&fit=crop', 
    title: 'Kyoto Evenings', 
    category: 'Tradition',
    location: 'Japan'
  },
  { 
    id: 3, 
    url: 'https://images.unsplash.com/photo-1533619031041-3972a98f7959?q=80&w=1000&auto=format&fit=crop', 
    title: 'Marrakesh Colors', 
    category: 'Street Life',
    location: 'Morocco'
  },
  { 
    id: 4, 
    url: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1200&auto=format&fit=crop', 
    title: 'Tribal Rhythm', 
    category: 'Rituals',
    location: 'Africa'
  },
  { 
    id: 5, 
    url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1000&auto=format&fit=crop', 
    title: 'The Silent Temple', 
    category: 'Religion',
    location: 'Bali'
  },
  { 
    id: 6, 
    url: 'https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?q=80&w=1000&auto=format&fit=crop', 
    title: 'City Lights', 
    category: 'Modernity',
    location: 'London'
  }
];
}
