import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AboutService, AboutItem } from '../../api/services/about.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AboutComponent implements OnInit {
  protected readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  cargando = true;
  error = false;

  mision?: AboutItem;
  vision?: AboutItem;
  valores: AboutItem[] = []; 

  constructor(private aboutService: AboutService) {}

  ngOnInit(): void {
    if (!this.browser) return;
    this.aboutService.getAllPublic().subscribe({
      next: (data: AboutItem[]) => {
        this.mision  = data.find(i => i.type === 'MISION');
        this.vision  = data.find(i => i.type === 'VISION');
        this.valores = data.filter(i => i.type === 'VALORES'); // 👈 CLAVE
        this.cargando = false;
      },
      error: () => {
        this.error = true;
        this.cargando = false;
      }
    });
  }
}

