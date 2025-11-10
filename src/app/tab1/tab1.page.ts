import { Pelicula } from './../interfaces/interfaces';
import { Component, OnInit } from '@angular/core';
import { Movies } from '../services/movies';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit{

  peliculasR: Pelicula[] = [];
  populares: Pelicula[] = [];

  constructor( private movies:Movies) {}

  ngOnInit() {
    this.movies.getFeature()
    .subscribe(resp => {
      this.peliculasR = resp.results;
    });

    this.getPopulares();


  }

  cargarMas(){ this.getPopulares(); }

  getPopulares(){
    this.movies.getPopulares()
    .subscribe(resp => {
      const arrTemp= [...this.populares, ...resp.results ];
this.populares= arrTemp;

    });

  }

}
