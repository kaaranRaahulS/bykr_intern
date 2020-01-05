import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DropofflocationPage } from './dropofflocation.page';

describe('DropofflocationPage', () => {
  let component: DropofflocationPage;
  let fixture: ComponentFixture<DropofflocationPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DropofflocationPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DropofflocationPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
