import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService, CartItem } from '../cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isNavbarCollapsed = true;
  isCartOpen = false;
  cartCount = 0;
  cartTotal = 0;
  cartItems: CartItem[] = [];

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    // Subscribe to cart updates
    this.cartService.getCartCount().subscribe(count => {
      this.cartCount = count;
    });

    this.cartService.getCartTotal().subscribe(total => {
      this.cartTotal = total;
    });

    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
    });
  }

  toggleNavbar() {
    this.isNavbarCollapsed = !this.isNavbarCollapsed;
  }

  toggleCartDropdown() {
    this.isCartOpen = !this.isCartOpen;
  }

  closeCartDropdown() {
    this.isCartOpen = false;
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeItem(productId);
    } else {
      this.cartService.updateQuantity(productId, quantity);
    }
  }

  removeItem(productId: number) {
    if (confirm('Remove this item from cart?')) {
      this.cartService.removeFromCart(productId);
    }
  }

  clearCart() {
    if (confirm('Clear your entire cart?')) {
      this.cartService.clearCart();
      this.closeCartDropdown();
    }
  }

  viewCart() {
    this.closeCartDropdown();
    this.router.navigate(['/cart']);
  }

  // Close dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    const cartDropdown = document.querySelector('.cart-dropdown');
    if (this.isCartOpen && cartDropdown && !cartDropdown.contains(target)) {
      this.closeCartDropdown();
    }
  }

  // Add these methods to your NavbarComponent class
getTotalItems(): number {
  return this.cartItems.reduce((total, item) => total + item.quantity, 0);
}

getTotalPrice(): number {
  return this.cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
}
}