import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalcularMediaComponent } from './calcular-media';

describe('CalcularMedia', () => {
  let component: CalcularMediaComponent;
  let fixture: ComponentFixture<CalcularMediaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcularMediaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalcularMediaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
