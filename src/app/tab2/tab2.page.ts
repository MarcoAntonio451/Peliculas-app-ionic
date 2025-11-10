import { Component } from '@angular/core';
import { Movies } from '../services/movies';
import { Pelicula } from '../interfaces/interfaces';
import { ModalController } from '@ionic/angular';
import { DetalleComponent } from '../components/detalle/detalle.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  textoBuscar='';
  peliculas: Pelicula[]=[];
  buscando=false;
  ideas: string[] = ['Spiderman', 'Glass', 'La Sociedad de la Nieve', 'Interestelar'];

  constructor(private moviesService: Movies, private modalCtrl: ModalController) {}

  buscar(event: any){
    const valor: string = event.detail.value;

    if( valor.length ===0 ){
      this.peliculas=[];
      this.buscando=false;
      return;
    }




    this.buscando=true;
this.moviesService.buscarPeliculas(valor).subscribe( (resp: any) =>{
  console.log(resp);
  this.peliculas= resp.results;
  this.buscando=false;
});

  }
  async detalle(id: number){
        const modal= await this.modalCtrl.create({
          component: DetalleComponent,
          componentProps:{
            id
          }
        });

        modal.present();



  }



}
