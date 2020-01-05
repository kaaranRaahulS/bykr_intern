import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DateandtimePage } from './dateandtime.page';

describe('DateandtimePage', () => {
  let component: DateandtimePage;
  let fixture: ComponentFixture<DateandtimePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DateandtimePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DateandtimePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
