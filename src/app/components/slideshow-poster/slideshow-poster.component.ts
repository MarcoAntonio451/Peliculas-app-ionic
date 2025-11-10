import { Component, Input, OnInit } from '@angular/core';
import { Pelicula, PeliculaDetalle} from 'src/app/interfaces/interfaces';
import { DetalleComponent } from '../detalle/detalle.component';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-slideshow-poster',
  templateUrl: './slideshow-poster.component.html',
  styleUrls: ['./slideshow-poster.component.scss'],
  standalone: false
})
export class SlideshowPosterComponent  implements OnInit {

  @Input() peliculas: (Pelicula | PeliculaDetalle)[] = [];


  constructor( private modalCtrl: ModalController) { }

  ngOnInit() {}



   async Detalle(id: number){
      const modal= await this.modalCtrl.create({
        component: DetalleComponent,
        componentProps:{
          id
        }
      });

      modal.present();
    }}
