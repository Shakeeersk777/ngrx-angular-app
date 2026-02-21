import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CombilelatestSubjectFormComponent } from './combilelatest-subject-form.component';

describe('CombilelatestSubjectFormComponent', () => {
  let component: CombilelatestSubjectFormComponent;
  let fixture: ComponentFixture<CombilelatestSubjectFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CombilelatestSubjectFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CombilelatestSubjectFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
