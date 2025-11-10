import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Genero, Genre, PeliculaDetalle, RespuestaCredits, RespuestaMDB } from '../interfaces/interfaces';
import { environment } from 'src/environments/environment';


const URL= environment.url;
const API_KEY= environment.apiKey;

@Injectable({
  providedIn: 'root'
})
export class Movies {

  generos: Genre[] = [];

  private popular=0;

  constructor(private http: HttpClient) { }

  private ejecutarQuery<T>( query: string ){
    query = URL + query;
    query += `&api_key=${ API_KEY }&language=es&include_image_language=es`;

    console.log(query);
    return this.http.get<T>( query );
  }



  getPopulares(){

    this.popular++;
    const query= `/discover/movie?sort_by=popularity.desc&page=${ this.popular }`;
    return this.ejecutarQuery<RespuestaMDB>( query );
  }

  buscarPeliculas( texto: string ){
    return this.ejecutarQuery(`/search/movie?query=${ texto }`);
  }

  getFeature(){

    const hoy= new Date();
    const ultimoDia= new Date (hoy.getFullYear(), hoy.getMonth() +1, 0 ).getDate();
    const mes= hoy.getMonth() +1;
    let mesString

if (mes<10){
  mesString ='0' + mes;
}else{
  mesString=mes;
}

    const inicio= `${ hoy.getFullYear() }-${ mesString }-01`;
    const fin= `${ hoy.getFullYear() }-${ mesString }-${ ultimoDia }`;
    return this.ejecutarQuery<RespuestaMDB>(`/discover/movie?primary_release_date.gte=${ inicio }&primary_release_date.lte=${ fin }`);
  }

  getPeliculaDetalle( id: number ){
    return this.ejecutarQuery<PeliculaDetalle>(`/movie/${ id }?a=1`);

}

getActores( id: number ){
    return this.ejecutarQuery<RespuestaCredits>(`/movie/${ id }/credits?a=1`);
}

cargarGeneros(): Promise<Genre[]> {

  return new Promise( resolve => {

  this.ejecutarQuery<any>(`/genre/movie/list?a=1`)
  .subscribe( resp => {
    this.generos = resp['genres'];
    console.log(this.generos);
    resolve(this.generos);
  });
});
}
}
