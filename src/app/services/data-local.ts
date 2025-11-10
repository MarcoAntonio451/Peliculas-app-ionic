import { Injectable } from '@angular/core';
import { PeliculaDetalle } from '../interfaces/interfaces';
import { Storage } from '@ionic/storage-angular';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class DataLocal {

  peliculas: PeliculaDetalle[] = [];
  private _storage: Storage | null = null;

  constructor(private storage: Storage, private toastCtrl: ToastController) {


    // En el constructor SÓLO van las inicializaciones
    this.init();
  }

  // 1. EL MÉTODO VA FUERA DEL CONSTRUCTOR
  async presentToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'bottom'
    });
    toast.present();
  }

  async init() {
    if (this._storage) {
      return;
    }
    this._storage = await this.storage.create();
  }


  async guardarPelicula(pelicula: PeliculaDetalle) {

    let existe = false;
    let mensaje = '';
    for (const peli of this.peliculas) {
      if (peli.id === pelicula.id) {
        existe = true;
        break;
      }
    }

    if (existe) {
      // Lógica de borrado
      this.peliculas = this.peliculas.filter(peli => peli.id !== pelicula.id);
      mensaje = 'Película eliminada de favoritos.';
    } else {
      // Lógica de guardado
      await this.init();
      await this.cargarPeliculas();
      this.peliculas.push(pelicula);
      mensaje = 'Película añadida a favoritos.';
    }

    // 2. MOSTRAR TOAST y GUARDAR se hacen al final,
    //    fuera del if/else, para que funcionen en ambos casos.
    this.presentToast(mensaje);
   
    // 3. GUARDAMOS la lista (ya sea la nueva o la filtrada)
    await this._storage!.set('peliculas', this.peliculas);
  }


  async cargarPeliculas() {
    await this.init();
    this.peliculas = (await this._storage!.get('peliculas')) || [];
    return this.peliculas;
  }

async cargarFavoritos(){
const peliculas= await this.storage.get('peliculas');
this.peliculas= peliculas || [];
return this.peliculas;
}




async existePelicula( id: number ): Promise<boolean> {

    // Asegúrate de que las películas estén cargadas desde el storage
    await this.cargarPeliculas();

    // Comprueba si alguna película en el arreglo local tiene el id
    // .some() devuelve true si lo encuentra, false si no
    const existe = this.peliculas.some( peli => peli.id === id );

    return existe;
  }
 
}
 

