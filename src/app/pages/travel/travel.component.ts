import { Component } from '@angular/core';

@Component({
  selector: 'app-travel',
  imports: [],
  templateUrl: './travel.component.html',
  styleUrl: './travel.component.scss'
})
export class TravelComponent {
  travelPhotos = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1000&auto=format&fit=crop',
      title: 'Postcards from Positano',
      category: 'Coastal',
      location: 'Amalfi Coast, Italy'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=1000&auto=format&fit=crop',
      title: 'The Slow Train',
      category: 'Journey',
      location: 'Sri Lanka'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop',
      title: 'Golden Hour at the Louvre',
      category: 'Cityscape',
      location: 'Paris, France'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=1000&auto=format&fit=crop',
      title: 'Endless Horizons',
      category: 'Adventure',
      location: 'Sahara Desert'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=1000&auto=format&fit=crop',
      title: 'Taj Mahal Mornings',
      category: 'Heritage',
      location: 'Agra, India'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
      title: 'Azure Solitude',
      category: 'Tropical',
      location: 'Maldives'
    }
  ];
}
