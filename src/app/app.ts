import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './components';
import { Header } from "./components/layout/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductList, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('product-dashboard-manager');
}
