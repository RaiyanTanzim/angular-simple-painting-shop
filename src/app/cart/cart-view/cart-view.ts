import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { MatCard } from '@angular/material/card';
import { MatListItem } from '@angular/material/list';
import { MatList } from '@angular/material/list';
import { MatAnchor } from '@angular/material/button';

@Component({
  selector: 'app-cart-view',
  imports: [CommonModule, MatCard, MatListItem, MatList, MatAnchor],
  templateUrl: './cart-view.html',
  styleUrl: './cart-view.css',
})
export class CartView implements OnInit {
  cartItems: Product[] = [];
  totalPrice: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.getCartItems().subscribe((data) => {
      this.cartItems = data;
      this.totalPrice = this.getTotalPrice();
    });
  }

  getTotalPrice(): number {
    let total = 0;
    for (let item of this.cartItems) {
      total += item.price;
    }
    return total;
  }

  clearCart(): void {
    this.cartService.clearCart().subscribe();
  }

  checkout(): void {
    this.cartService.checkout(this.cartItems).subscribe();
  }
}
