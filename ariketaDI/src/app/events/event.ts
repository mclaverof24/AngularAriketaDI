import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.euskadi.eus/culture/events/v1.0/events/byType';

  getEventsByType(type: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${type}`);
  }
}
