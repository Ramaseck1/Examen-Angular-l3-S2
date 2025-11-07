import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Approvissionnement } from './approvisionnement';

describe('Approvissionnement', () => {
  let component: Approvissionnement;
  let fixture: ComponentFixture<Approvissionnement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Approvissionnement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Approvissionnement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
