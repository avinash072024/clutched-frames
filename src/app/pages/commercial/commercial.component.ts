import { Component } from '@angular/core';

@Component({
  selector: 'app-commercial',
  imports: [],
  templateUrl: './commercial.component.html',
  styleUrl: './commercial.component.scss'
})
export class CommercialComponent {
  commercialPhotos = [
    // 1. Tall Vertical - Fashion/Apparel
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
      title: 'Minimalist Footwear',
      category: 'Product',
      client: 'Stride Co.'
    },
    // 2. Standard Vertical - Tech/Gadgets
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
      title: 'The Smart Watch',
      category: 'Lifestyle',
      client: 'TechVibe'
    },
    // 3. Horizontal/Wide - Interior Design
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
      title: 'Modern Workspace',
      category: 'Architecture',
      client: 'DesignHub'
    },
    // 4. Extra Tall Vertical - Editorial Fashion
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop',
      title: 'Urban Collection',
      category: 'Fashion',
      client: 'Vogue'
    },
    // 5. Standard Vertical - Luxury Goods
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1526170315873-3a56162820a0?q=80&w=1000&auto=format&fit=crop',
      title: 'Retro Optics',
      category: 'E-Commerce',
      client: 'Lumina'
    },
    // 6. Wide/Panoramic - Automotive
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
      title: 'Precision in Motion',
      category: 'Automotive',
      client: 'Velocity'
    }
  ];
}
