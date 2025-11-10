import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Cast, PeliculaDetalle } from 'src/app/interfaces/interfaces';
import { DataLocal } from 'src/app/services/data-local';
import { Movies } from 'src/app/services/movies';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss'],
  standalone: false
})
export class DetalleComponent  implements OnInit {

  @Input() id!: number;

  pelicula: PeliculaDetalle= {};
  oculto=150;
  actores: Cast[] = [];
  estrella= 'heart-outline';



  constructor(private moviesService: Movies,
    private modalCtrl: ModalController, private dataLocal: DataLocal
  ) { }

  ngOnInit() {

    this.dataLocal.existePelicula(this.id)
    .then( existe => this.estrella = (existe) ? 'heart' : 'heart-outline' );
        //console.log(this.id);
    this.moviesService.getPeliculaDetalle(this.id)
    .subscribe( resp => {
      console.log(resp);
      this.pelicula = resp;
    });

    this.moviesService.getActores(this.id)
    .subscribe( resp => {
      console.log(resp);
      this.actores = resp.cast;
    });
  }

  regresar(){
    this.modalCtrl.dismiss();
  }

  async favorito(){
    // 1. Llama al servicio (que guarda o borra) y espera
    await this.dataLocal.guardarPelicula(this.pelicula);

    // 2. Simplemente invierte el estado de la estrella
    this.estrella = (this.estrella === 'heart') ? 'heart-outline' : 'heart';
  }

}
