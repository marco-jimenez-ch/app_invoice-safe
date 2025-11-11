import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NuevoProyectoPage } from './nuevo-proyecto.page';

describe('NuevoProyectoPage', () => {
  let component: NuevoProyectoPage;
  let fixture: ComponentFixture<NuevoProyectoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NuevoProyectoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
