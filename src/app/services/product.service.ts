import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Product } from '../interfaces/product.interface';
import { SAMPLE_PRODUCTS } from '../data/sample-products.data';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  /**
   * Get all products
   * Simulates API delay of 500ms
   */
  getProducts(): Observable<Product[]> {
    return of(SAMPLE_PRODUCTS).pipe(delay(500));
  }

  /**
   * Get paginated products
   * @param size - Number of products per page
   * @param offset - Starting index (page * size)
   * Simulates API delay of 500ms
   */
  getPaginatedProducts(size: number, offset: number): Observable<Product[]> {
    const startIndex = offset;
    const endIndex = offset + size;
    const paginatedProducts = SAMPLE_PRODUCTS.slice(startIndex, endIndex);
    return of(paginatedProducts).pipe(delay(500));
  }

  /**
   * Get a single product by ID
   * Simulates API delay of 300ms
   */
  getProductById(id: number): Observable<Product | undefined> {
    return of().pipe(delay(300));
  }

  /**
   * Get products by category
   * Simulates API delay of 400ms
   */
  getProductsByCategory(category: string): Observable<Product[]> {
    return of();
  }

  /**
   * Get products that are in stock
   * Simulates API delay of 400ms
   */
  getInStockProducts(): Observable<Product[]> {
    return of();
  }

  /**
   * Search products by name
   * Simulates API delay of 400ms
   */
  searchProducts(query: string): Observable<Product[]> {
    return of().pipe(delay(400));
  }

  /**
   * Get all unique categories
   * Simulates API delay of 200ms
   */
  getCategories(): Observable<string[]> {
    return of(['']).pipe(delay(200));
  }

  /**
   * Get total count of products
   * Useful for pagination
   */
  getTotalCount(): Observable<number> {
    return of(SAMPLE_PRODUCTS.length).pipe(delay(200));
  }
}

