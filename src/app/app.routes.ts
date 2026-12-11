import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Home | Wave by ZAEROX', data: { description: "One voice. Every device." }, loadComponent: () => import('./pages/home/home.component').then(m => m.HomePageComponent) },
  { path: 'product', title: 'Product | Wave by ZAEROX', data: { description: "Explore Audio Share and Live Translation." }, loadComponent: () => import('./pages/product/product.component').then(m => m.ProductPageComponent) },
  { path: 'how-it-works', title: 'How It Works | Wave by ZAEROX', data: { description: "Start sharing in a few simple steps." }, loadComponent: () => import('./pages/how-it-works/how-it-works.component').then(m => m.HowItWorksPageComponent) },
  { path: 'use-cases', title: 'Use Cases | Wave by ZAEROX', data: { description: "Where Wave brings people together." }, loadComponent: () => import('./pages/use-cases/use-cases.component').then(m => m.UseCasesPageComponent) },
  { path: 'pricing', title: 'Pricing | Wave by ZAEROX', data: { description: "Audio Share is free. Translation uses credits." }, loadComponent: () => import('./pages/pricing/pricing.component').then(m => m.PricingPageComponent) },
  { path: 'about', title: 'About | Wave by ZAEROX', data: { description: "The story of Wave by ZAEROX." }, loadComponent: () => import('./pages/about/about.component').then(m => m.AboutPageComponent) },
  { path: 'download', title: 'Download | Wave by ZAEROX', data: { description: "Download Wave for Android when the release is available." }, loadComponent: () => import('./pages/download/download.component').then(m => m.DownloadPageComponent) },
  { path: 'support', title: 'Support & FAQ | Wave by ZAEROX', data: { description: "Help with using Wave and frequently asked questions." }, loadComponent: () => import('./pages/support/support.component').then(m => m.SupportPageComponent) },
  { path: 'privacy-terms', title: 'Privacy & Terms | Wave by ZAEROX', data: { description: "Legal documents and policies." }, loadComponent: () => import('./pages/privacy-terms/privacy-terms.component').then(m => m.PrivacyTermsPageComponent) },
  { path: 'privacy', title: 'Privacy Policy | Wave by ZAEROX', data: { description: "Wave privacy policy \u2014 draft pending legal review." }, loadComponent: () => import('./pages/privacy/privacy.component').then(m => m.PrivacyPageComponent) },
  { path: 'terms', title: 'Terms of Service | Wave by ZAEROX', data: { description: "Wave terms \u2014 draft pending legal review." }, loadComponent: () => import('./pages/terms/terms.component').then(m => m.TermsPageComponent) },
  { path: '**', title: 'Page Not Found | WAVE', data: { description: 'This WAVE page could not be found.', noIndex: true }, loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundPageComponent) }
];
