import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../event';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-list.html'
})
export class EventListComponent implements OnInit {
  private eventService = inject(EventService);
  private route = inject(ActivatedRoute);
  
  events: any[] = [];

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const typeId = params['type'];
      this.loadEvents(typeId);
    });
  }

  loadEvents(type: number) {
    this.eventService.getEventsByType(type).subscribe((data) => {
      this.events = data.items;
    });
  }
}