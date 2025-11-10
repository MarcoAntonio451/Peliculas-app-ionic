// En: src/app/tab3/tab3.page.ts

import { Component, OnInit } from '@angular/core';
// Importa AMBOS tipos de película
import { PeliculaDetalle, Genero, Pelicula, Genre } from '../interfaces/interfaces';
import { DataLocal } from '../services/data-local';
import { Movies } from '../services/movies';
import { firstValueFrom } from 'rxjs';

// (Opcional) Define la nueva estructura
interface GeneroConPeliculas {
  name: string;
  pelis: PeliculaDetalle[]; // Usamos PeliculaDetalle porque eso es lo que guardamos
}

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {

  peliculas: PeliculaDetalle[] = []; // Tus favoritos
  generos: Genre[] = [];

favoritoGenero:any[]=[];
  // ¡LA VARIABLE QUE USAREMOS EN EL HTML!
  peliculasPorGenero: GeneroConPeliculas[] = [];

  constructor(private dataLocal: DataLocal,
              private moviesService: Movies) {}

async ionViewWillEnter() {
  this.peliculas = await this.dataLocal.cargarFavoritos();
    this.generos = await this.moviesService.cargarGeneros() as Genre[]; // (Usamos 'as' si tu método devuelve Promise<any>)
    this.pelisPorGenero(this.generos, this.peliculas);
    this.agruparPeliculasPorGenero();

}

  agruparPeliculasPorGenero() {
    this.peliculasPorGenero = [];

    for (const genero of this.generos) {

      const peliculasDeEsteGenero = this.peliculas.filter(pelicula => {
        // Comprueba si la película tiene géneros y si alguno coincide
        return pelicula.genres?.some(g => g.id === genero.id);
      });

      if (peliculasDeEsteGenero.length > 0) {
        this.peliculasPorGenero.push({
          name: genero.name,
          pelis: peliculasDeEsteGenero
        });
      }
    }
  }

  pelisPorGenero(generos: Genre[], peliculas:PeliculaDetalle[]){

    this.favoritoGenero=[];

    generos.forEach( genero => {
      this.favoritoGenero.push({
        genero: genero.name,
        pelis:peliculas.filter(peli =>{
          return peli.genres?.find( genre => genre.id === genero.id );
        })
      });
      });
console.log

  }
}
