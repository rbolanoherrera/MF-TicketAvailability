import { Component, ChangeDetectorRef, NgZone, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  //imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('ticket-availability');

  movieId:number | null = null;
  availability: any[] = [43, 100, 23, 45, 67, 87];
  availableTickets = 0;

    private movieSelectedHandler = (event: Event) => {
        const customEvent = event as CustomEvent;
        this.ngZone.run(() => {
          this.movieId = Number(customEvent?.detail?.movieId);
          console.log('Movie selected:', this.movieId);
          console.log('Movie selected-1:', this.movieId-1);
          this.availableTickets = this.availability[this.movieId!-1];
          this.cdr.detectChanges();
        });
    };

    constructor(private ngZone: NgZone, private cdr: ChangeDetectorRef) {
        
    }

  ngOnInit() {
    window.addEventListener('movieSelected', this.movieSelectedHandler);
  }

  ngOnDestroy() {
    window.removeEventListener('movieSelected', this.movieSelectedHandler);
  }

  getAvailability(id:number) {
    console.log('available tickets:', this.availability[id]);
    this.availableTickets = this.availability[id];
  }

}
