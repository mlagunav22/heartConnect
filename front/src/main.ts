import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { environment } from './app/environments/environment';

/** Carga la API de Google Maps solo si hay clave configurada (nunca va en el repositorio). */
function cargarGoogleMaps(clave: string): Promise<void> {
  return new Promise((resolve) => {
    if (!clave) {
      console.warn('HeartConnect: falta googleMapsApiKey en environment.ts; los mapas de los eventos no se mostrarán.');
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(clave)}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      console.error('HeartConnect: no se pudo cargar Google Maps.');
      resolve();
    };
    document.head.appendChild(script);
  });
}

cargarGoogleMaps(environment.googleMapsApiKey).then(() =>
  bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err))
);
