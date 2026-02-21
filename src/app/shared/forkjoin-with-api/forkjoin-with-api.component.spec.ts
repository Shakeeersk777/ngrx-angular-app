import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForkjoinWithApiComponent } from './forkjoin-with-api.component';

describe('ForkjoinWithApiComponent', () => {
  let component: ForkjoinWithApiComponent;
  let fixture: ComponentFixture<ForkjoinWithApiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForkjoinWithApiComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForkjoinWithApiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
