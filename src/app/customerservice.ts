import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Customerservice {
  
  constructor(private http: HttpClient) { }
  getCustomers() {
    return this.http.get("https://makeup-api.herokuapp.com/api/v1/products.json?product_type=lipstick");
  }
  

}
