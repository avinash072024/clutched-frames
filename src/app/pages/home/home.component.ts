import { Component } from '@angular/core';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';

@Component({
  selector: 'app-home',
  imports: [TestimonialsComponent, GalleryComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
