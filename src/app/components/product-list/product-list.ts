import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/product.interface';
import { ProductCard } from '../product-card/product-card';
// import {MatPaginatorModule} from '@angular/material/paginator';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  imports:[ProductCard],
  styleUrl: './product-list.scss'
})
export class ProductList implements OnInit {
  public products : Product[] = [];

  constructor(private productService: ProductService){}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        console.log('ProductList::ngOnInit::next', products);
      }
    })
  }
}

