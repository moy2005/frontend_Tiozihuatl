import { Routes } from '@angular/router';
import { onlineGuard } from './pwa/online.guard';
import { OfflinePageComponent } from './pwa/offline-page.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password';
import { ResetPasswordComponent } from './auth/reset-password/reset-password';
import { PerfilUsuarioComponent } from './pages/perfil-usuario/perfil-usuario';
import { AuthGuard } from './guards/auth.guard';
import { VerificarCorreoComponent } from './auth/verificar-correo/verificar-correo';
import { Privacidad } from './pages/legal/privacidad/privacidad';
import { Terminos } from './pages/legal/terminos/terminos';
import { Seguridad } from './pages/legal/seguridad/seguridad';
import { InicioComponent } from './pages/inicio/inicio';
import { AdminLayoutComponent } from './pages/admin/admin-layout/admin-layout';
import { GestionUsuariosComponent } from './pages/admin/gestion-usuarios/gestion-usuarios';
import { GestionFaqComponent } from './pages/admin/gestion-faq/gestion-faq';
import { GestionContactoComponent } from './pages/admin/gestion-contacto/gestion-contacto';
import { ContactanosComponent } from './pages/contactanos/contactanos';
import { GestionNoticiasComponent } from './pages/admin/gestion-noticias/gestion-noticias';
import { GestionEventosComponent } from './pages/admin/gestion-eventos/gestion-eventos';
import { NoticiasComponent } from './pages/noticias/noticias';
import { DetalleNoticiaComponent } from './pages/noticias/detalle-noticia';
import { EventosComponent } from './pages/eventos/eventos';
import { DetalleEventoComponent } from './pages/eventos/detalle-evento';
import { CatalogoComponent } from './pages/biblioteca/catalogo-bibliografico/catalog.component';
import { DetalleLibroComponent } from './pages/biblioteca/catalogo-bibliografico/detalle-libro.component';
import { CalendarioComponent } from './pages/calendario/calendario.component';
import { GestionCatalogoComponent} from './pages/admin/gestion-catalogo/gestion-catalogo';
import { GestionCalendarioComponent } from './pages/admin/gestion-calendario/gestion-calendario'
import { Error400Component } from './pages/error/error-400/error-400.component';
import { Error404Component } from './pages/error/error-404/error-404.component';
import { Error500Component } from './pages/error/error-500/error-500.component';
import { GestionPrestamosComponent } from './pages/admin/gestion-prestamos/gestion-prestamos';
import { GestionBackupsComponent} from './pages/admin/gestion-backups/gestion-backups';
import { MagazinesComponent } from './pages/magazines/magazines.component';
import { MagazineDetailComponent } from './pages/magazines/magazine-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { AboutComponent } from './pages/about/about.component';
import { GestionAboutComponent } from './pages/admin/gestion-about/gestion-about';
import { MyPurchases } from './pages/my-purchases/my-purchases';
import { MyLoans } from './pages/my-loans/my-loans';
import { ActivateAccountComponent } from './auth/activate-account/activate-account';
import { GestionMantenimientoComponent } from './pages/admin/gestion-maintenance/gestion-maintenance';
import { GestionPeriodosComponent } from './pages/admin/gestion-periodos/gestion-periodos.component';
import { MaterialesDocComponent } from './pages/materiales-doc/materiales-doc.component';
import { MaterialesComponent } from './pages/materiales/materiales.component';
import { GestionMateriasComponent } from './pages/admin/gestion-materias/gestion-materias.component';
import { GestionMaterialesComponent } from './pages/admin/gestion-materiales/gestion-materiales.component';
import { GestionPrivacidadComponent } from './pages/admin/gestion-privacidad/gestion-privacidad.component';
import { GestionTerminosComponent} from './pages/admin/gestion-terminos/gestion-terminos.component';
import { GestionPagosComponent } from './pages/admin/gestion-pagos/gestion-pagos.component';
import { GestionDescuentosComponent } from './pages/admin/gestion-descuentos/gestion-descuentos.component';
import { GestionNotificacionesComponent } from './pages/admin/gestion-notificaciones/gestion-notificaciones';

const applicationRoutes: Routes = [
  { path: 'sin-conexion', component: OfflinePageComponent },
  { path: '', component: InicioComponent, pathMatch: 'full' },

  // Públicas
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path:'reset-password', component: ResetPasswordComponent},
  { path: 'verificar-correo', component: VerificarCorreoComponent },
  { path: 'inicio', redirectTo: '/', pathMatch: 'full' },
  { path: 'privacidad', component: Privacidad},
  { path: 'terminos', component: Terminos},
  { path: 'seguridad', component: Seguridad},
  { path: 'contactanos',component: ContactanosComponent},
  { path: 'noticias',component: NoticiasComponent},
  { path: 'noticias/:id', component: DetalleNoticiaComponent},
  { path: 'eventos', component: EventosComponent},
  { path: 'eventos/:id', component: DetalleEventoComponent},
  { path: 'about', component: AboutComponent },
  { path: 'calendario', component: CalendarioComponent},
  { path: 'activar', component: ActivateAccountComponent },
  { path: 'catalogo', component: CatalogoComponent, canActivate: [AuthGuard], data: { roles: ['Estudiante', 'Administrador', 'Docente','Bibliotecario'] }},

  // Protegidas (todas con AuthGuard)
  { path: 'perfil', component: PerfilUsuarioComponent, canActivate: [AuthGuard] },
  { path: 'magazines', component: MagazinesComponent, canActivate: [AuthGuard]},
  {
    path: 'magazines/view/:id',
    loadComponent: () => import('./pages/magazines/magazine-viewer.component').then(m => m.MagazineViewerComponent),
    canActivate: [AuthGuard],
  },
  { path: 'magazines/:id', component: MagazineDetailComponent, canActivate: [AuthGuard]},
  { path: 'cart', component: CartComponent, canActivate: [AuthGuard] },
  { path: 'checkout', component: CheckoutComponent, canActivate: [AuthGuard] },
  { path: 'my-purchases', component: MyPurchases, canActivate: [AuthGuard] },
  { path: 'my-loans', component: MyLoans, canActivate: [AuthGuard] },
  { path: 'biblioteca/detalle/:id', component: DetalleLibroComponent, canActivate: [AuthGuard], data: { roles: ['Estudiante', 'Administrador', 'Docente', 'Bibliotecario'] }},
  {
    path: 'biblioteca/libro/:id',
    loadComponent: () => import('./pages/biblioteca/catalogo-bibliografico/visor-libro.component').then(m => m.VisorLibroComponent),
    canActivate: [AuthGuard],
    data: { roles: ['Estudiante', 'Administrador', 'Docente', 'Bibliotecario'] },
  },
  { path: 'materiales', component: MaterialesComponent, canActivate: [AuthGuard], data: { roles: ['Estudiante', 'Administrador'] }},
  { path: 'materiales-doc', component: MaterialesDocComponent, canActivate: [AuthGuard], data: { roles: ['Docente'] }},

  // Panel de administrador con rutas anidadas
  { path: 'admin', component: AdminLayoutComponent, canActivate: [AuthGuard], data: { roles: ['Administrador'], hideNavbar: true},
    children: [
      { path: '', redirectTo: 'usuarios', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboardComponent),
      },
      { path: 'usuarios', component: GestionUsuariosComponent },
      { path: 'preguntas', component: GestionFaqComponent },
      { path: 'contactos', component: GestionContactoComponent },
      { path:'noticias',component:GestionNoticiasComponent},
      { path: 'eventos', component: GestionEventosComponent },
      { path: 'libros', component: GestionCatalogoComponent },
      { path : 'calendario-admin', component: GestionCalendarioComponent },
      { path : 'prestamos', component:GestionPrestamosComponent },
      { path : 'backups', component:GestionBackupsComponent },
      { path: 'about', component: GestionAboutComponent },
      {
        path: 'revistas',
        loadComponent: () => import('./pages/admin/gestion-revistas/gestion-revistas.component').then(m => m.GestionRevistasComponent),
      },
      { path: 'pagos', component: GestionPagosComponent },
      { path: 'descuentos', component: GestionDescuentosComponent },
      {
        path: 'monitoreo',
        loadComponent: () => import('./pages/admin/monitoreo/monitoreo').then(m => m.MonitoreoComponent),
      },
      {
        path: 'reportes',
        loadComponent: () => import('./pages/admin/reportes/reportes').then(m => m.ReportesComponent),
      },
      { path: 'mantenimiento', component: GestionMantenimientoComponent},
      { path: 'periodos', component: GestionPeriodosComponent},
      { path: 'materias', component: GestionMateriasComponent},
      { path: 'materiales', component: GestionMaterialesComponent },
      { path: 'privacidad', component: GestionPrivacidadComponent},
      { path: 'terminos', component: GestionTerminosComponent},
      { path: 'notificaciones', component: GestionNotificacionesComponent },
    ]
  },
  
  // Rutas de error específicas (públicas)
  { path: 'error-400', component: Error400Component },
  { path: 'error-404', component: Error404Component, title: 'Página no encontrada | IEST Tiozihuatl' },
  { path: 'error-500', component: Error500Component },

  { path: '**', component: Error404Component, title: 'Página no encontrada | IEST Tiozihuatl' },
];

export const routes: Routes = [{ path: '', canActivateChild: [onlineGuard], children: applicationRoutes }];
