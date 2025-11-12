import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuarioForms } from './usuario-forms';

describe('UsuarioForms', () => {
  let component: UsuarioForms;
  let fixture: ComponentFixture<UsuarioForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuarioForms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuarioForms);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
