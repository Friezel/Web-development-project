import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toeuro',
})
export class ToeuroPipe implements PipeTransform {
  transform(value: number): unknown {
    if(!value){
      return null;
    }
    return value.toString()+" &#8364";
  }
}
