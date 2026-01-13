import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent {
  @Input() isSidebar: boolean = false;

  menuItems = [
    { id: 1, name: 'Kontzertuak' },
    { id: 3, name: 'Erakusketa' },
    { id: 4, name: 'Dantza' }
  ];
}