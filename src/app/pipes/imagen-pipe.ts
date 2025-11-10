import { isStandalone, Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';

const URL = environment.imgPath

@Pipe({
  name: 'imagen',
  standalone:false
})
export class ImagenPipe implements PipeTransform {

  transform( img: string, size: string='w500'): string {

    if (!img) {
      return './assets/img/no-image-banner.jpg';
    }
      const imgURL = `${ URL }/${ size }${ img }`;


    return imgURL;
  }

}
