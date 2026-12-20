import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterstrings',
})
export class FilterstringsPipe implements PipeTransform {
  transform(values: string[]): unknown {
    if(!values){
      return null;
    }
    const gesorteerd = [...values].sort((a,b)=>a.localeCompare(b,'nl'));
    return gesorteerd;
  }
}
