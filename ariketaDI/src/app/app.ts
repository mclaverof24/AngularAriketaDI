import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importa el componente del menú (asegúrate de que la ruta sea correcta)
import { MenuComponent } from './shared/components/menu/menu'; 

@Component({
  selector: 'app-root',
  standalone: true, // Asegúrate de que esto esté aquí (o se asume en versiones nuevas)
  imports: [RouterOutlet, MenuComponent], // <-- Añádelo aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ariketaDI');
}