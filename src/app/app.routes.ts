import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { Constants } from './models/constants';
import { AboutComponent } from './pages/about/about.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PortraitsComponent } from './pages/portraits/portraits.component';
import { CultureComponent } from './pages/culture/culture.component';
import { NatureComponent } from './pages/nature/nature.component';
import { TravelComponent } from './pages/travel/travel.component';
import { CommercialComponent } from './pages/commercial/commercial.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent,
        title: `${Constants.APP_NAME} - Home`
    },
    {
        path: 'about',
        component: AboutComponent,
        title: `${Constants.APP_NAME} - About`
    },
    {
        path: 'contact',
        component: ContactComponent,
        title: `${Constants.APP_NAME} - Contact`
    },
    {
        path: 'works/portraits',
        component: PortraitsComponent,
        title: `${Constants.APP_NAME} - Portraits`
    },
    {
        path: 'works/culture',
        component: CultureComponent,
        title: `${Constants.APP_NAME} - Culture`
    },
    {
        path: 'works/nature',
        component: NatureComponent,
        title: `${Constants.APP_NAME} - Nature`
    },
    {
        path: 'works/travel',
        component: TravelComponent,
        title: `${Constants.APP_NAME} - Travel`
    },
    {
        path: 'works/commercial',
        component: CommercialComponent,
        title: `${Constants.APP_NAME} - Commercial`
    },
    {
        path: '**',
        component: NotFoundComponent,
        title: `${Constants.APP_NAME} - Not Found`
    }
];
