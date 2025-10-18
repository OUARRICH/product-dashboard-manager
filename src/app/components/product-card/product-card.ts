import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  imports:[CurrencyPipe],
  styleUrl: './product-card.scss'
})
export class ProductCard {
  @Input() public product: Product | undefined = undefined;
}
