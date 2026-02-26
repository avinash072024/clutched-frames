import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { Constants } from '../../models/constants';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  themeService = inject(ThemeService);
  appName = Constants.APP_NAME;
  appName1 = Constants.APP_NAME1;
  appName2 = Constants.APP_NAME2;
}
