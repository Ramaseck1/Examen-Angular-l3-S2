import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAppro } from './liste-appro';

describe('ListeAppro', () => {
  let component: ListeAppro;
  let fixture: ComponentFixture<ListeAppro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeAppro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeAppro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
