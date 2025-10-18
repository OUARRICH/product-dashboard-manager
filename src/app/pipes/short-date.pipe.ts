import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDate',
  standalone: true
})
export class ShortDatePipe implements PipeTransform {
  private readonly monthsFirstLetter: { [key: number]: string } = {
    0: 'J',  // Janvier
    1: 'F',  // Février
    2: 'M',  // Mars
    3: 'A',  // Avril
    4: 'M',  // Mai
    5: 'J',  // Juin
    6: 'J',  // Juillet
    7: 'A',  // Août
    8: 'S',  // Septembre
    9: 'O',  // Octobre
    10: 'N', // Novembre
    11: 'D'  // Décembre
  };

  transform(value: string | Date | null | undefined): string {
    if (!value) {
      return '';
    }

    const date = new Date(value);
    
    if (isNaN(date.getTime())) {
      return '';
    }

    const day = date.getDate();
    const monthLetter = this.monthsFirstLetter[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${monthLetter} ${year}`;
  }
}

