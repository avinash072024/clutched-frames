import { Component } from '@angular/core';

@Component({
  selector: 'app-nature',
  imports: [],
  templateUrl: './nature.component.html',
  styleUrl: './nature.component.scss'
})
export class NatureComponent {
  naturePhotos = [
  // 1. Extra Tall Vertical - Forest/Trees
  { 
    id: 1, 
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000&auto=format&fit=crop', 
    title: 'Sun-Drenched Pines', 
    category: 'Forest',
    location: 'Oregon, USA'
  },
  // 2. Standard Vertical - Wildlife/Detail
  { 
    id: 2, 
    url: 'https://images.unsplash.com/photo-1543946207-39bd91e70ca7?q=80&w=1000&auto=format&fit=crop', 
    title: 'The Silent Watcher', 
    category: 'Wildlife',
    location: 'British Columbia'
  },
  // 3. Horizontal/Short - Lake/Reflections
  { 
    id: 3, 
    url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop', 
    title: 'Alpine Mirror', 
    category: 'Landscape',
    location: 'Switzerland'
  },
  // 4. Tall Vertical - Waterfall/Height
  { 
    id: 4, 
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1000&auto=format&fit=crop', 
    title: 'Cascading Mist', 
    category: 'Waterfall',
    location: 'Iceland'
  },
  // 5. Standard Vertical - Desert/Texture
  { 
    id: 5, 
    url: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=1000&auto=format&fit=crop', 
    title: 'Golden Ripples', 
    category: 'Desert',
    location: 'Sahara'
  },
  // 6. Wide/Panoramic - Mountain Range
  { 
    id: 6, 
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop', 
    title: 'The Peak of Serenity', 
    category: 'Mountains',
    location: 'Himalayas'
  }
];
}
