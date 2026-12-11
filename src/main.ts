import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';

const isAdmin = () => /^\/admin(?:\/|$)/.test(window.location.pathname);
const admin = isAdmin();
const stylesheet = document.createElement('link');
stylesheet.rel = 'stylesheet';
stylesheet.href = admin ? '/assets/wave-admin/admin.css' : '/assets/wave-site/styles.css';
document.head.appendChild(stylesheet);

// A full navigation separates the two application shells and global styles.
window.addEventListener('popstate', () => { if (isAdmin() !== admin) window.location.reload(); });

async function start() {
  if (admin) {
    document.title = 'Wave Admin Console | ZAEROX';
    document.documentElement.classList.remove('js');
    document.querySelector('meta[name="robots"]')?.remove();
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#203a37');
    document.querySelector('wave-app')?.replaceWith(document.createElement('app-root'));
    const { AdminConsoleComponent } = await import('./app/admin/admin-console.component');
    await bootstrapApplication(AdminConsoleComponent, { providers: [provideZonelessChangeDetection()] });
  } else {
    const { AppComponent } = await import('./app/app.component');
    const { appConfig } = await import('./app/app.config');
    await bootstrapApplication(AppComponent, appConfig);
  }
}
start().catch(error => console.error(error));
