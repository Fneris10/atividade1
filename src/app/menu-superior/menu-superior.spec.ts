import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuSuperiorComponent } from './menu-superior';

describe('MenuSuperior', () => {
  let component: MenuSuperiorComponent;
  let fixture: ComponentFixture<MenuSuperiorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuSuperiorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuSuperiorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
