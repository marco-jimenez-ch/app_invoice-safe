import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-nuevo-proyecto',
  templateUrl: './nuevo-proyecto.page.html',
  styleUrls: ['./nuevo-proyecto.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class NuevoProyectoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
