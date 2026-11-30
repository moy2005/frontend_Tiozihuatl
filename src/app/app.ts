import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { AuthService } from './api/services/auth';
import { VirtualAssistantComponent } from './components/virtual-assistant/virtual-assistant';
import { PwaStatusComponent } from './pwa/pwa-status.component';
import { ConnectivityService } from './pwa/connectivity.service';
import { PwaService } from './pwa/pwa.service';
import { PushNotificationService } from './pwa/push-notification.service';
import { playSplashIntro } from './splash-intro';
import { SeoService } from './seo/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, VirtualAssistantComponent, PwaStatusComponent],
  templateUrl: './app.html',
  styles: [`
    .app-shell {
      position: relative;
      min-height: calc(100vh - 10rem);
    }

    @media (max-width: 768px) {
      .app-shell {
        min-height: calc(100vh - 8rem);
      }
    }
  `],
})
export class App {
  readonly connection = inject(ConnectivityService);
  private readonly pwa = inject(PwaService);
  private readonly push = inject(PushNotificationService);
  private readonly seo = inject(SeoService);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  mostrarNavbar = signal(true);
  mostrarFooter = signal(true);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService
  ) {
    afterNextRender(() => {
      this.connection.start();
      this.pwa.start();
      this.push.start();
      void this.push.syncSession(() => this.auth.getSessionUserId());
      void playSplashIntro(this.router);
    });
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(event => {
        this.seo.updateRoute(event.urlAfterRedirects);
        if (this.browser) {
          this.auth.registerSessionActivity();
          void this.push.syncSession(() => this.auth.getSessionUserId());
        }

        let currentRoute = this.route.firstChild;
        let hideNavbar = false;

        while (currentRoute) {
          if (currentRoute.snapshot.data['hideNavbar']) {
            hideNavbar = true;
            break;
          }
          currentRoute = currentRoute.firstChild;
        }

        this.mostrarNavbar.set(!hideNavbar);
        this.mostrarFooter.set(!hideNavbar);
      });
  }
}
