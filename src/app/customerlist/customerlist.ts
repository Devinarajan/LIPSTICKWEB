import { Component, OnInit } from '@angular/core';
import { Customerservice } from '../customerservice';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customerlist',
  imports: [HttpClientModule, CommonModule],
  templateUrl: './customerlist.html',
  styleUrl: './customerlist.css',
})
export class Customerlist implements OnInit {
  customers: any[] = [];

  constructor(private customerService: Customerservice) {}

  ngOnInit() {
    this.customerService.getCustomers().subscribe((data:any) => {
      this.customers = data.map((product: any, index: number) => {
        if (!product.image_link || product.image_link === '') {
          const fallbackImages = [
            'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=200&h=200&fit=crop',
            'https://images.unsplash.com/photo-1631214540242-6c6aa8bc1b52?w=200&h=200&fit=crop',
            'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200&h=200&fit=crop',
            'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop'
          ];
          product.image_link = fallbackImages[index % fallbackImages.length];
        }
        return product;
      });
    });
  }
  

}
