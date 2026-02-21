import { HttpClient } from '@angular/common/http';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  fromEvent,
  map,
  switchMap,
} from 'rxjs';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
})
export class SearchBarComponent implements OnInit, AfterViewInit {
  @ViewChild('searchInput') searchInput!: ElementRef;

  searchVal = new FormControl();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.searchVal.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((val) =>
          this.http.get(`https://dummyjson.com/products/search?q=${val}`),
        ),
      )
      .subscribe((res) => console.log({ res }));
  }

  ngAfterViewInit(): void {
    fromEvent(this.searchInput.nativeElement, 'input')
      .pipe(
        map((event: any) => (event.target as HTMLInputElement).value),
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((val) =>
          this.http.get(`https://dummyjson.com/products/search?q=${val}`),
        ),
      )
      .subscribe((res) => console.log({ res }));
  }
}
