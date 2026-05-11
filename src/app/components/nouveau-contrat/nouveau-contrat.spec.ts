import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauContrat } from './nouveau-contrat';

describe('NouveauContrat', () => {
  let component: NouveauContrat;
  let fixture: ComponentFixture<NouveauContrat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauContrat],
    }).compileComponents();

    fixture = TestBed.createComponent(NouveauContrat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
