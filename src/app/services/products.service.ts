import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Product} from "../model/product.model";
import {environment} from "../../environments/environment";
@Injectable({providedIn:"root"})
export class ProductsService{
  constructor(private http:HttpClient) {
  }

  getAllProducts() : Observable<Product[]>{
    return this.http.get<Product[]>(`${environment.apiUrl}/products`);
  }
  getSelectedProducts() : Observable<Product[]>{
    return this.http.get<Product[]>(`${environment.apiUrl}/products?selected=true`);
  }
  getAvailableProducts() : Observable<Product[]>{
    return this.http.get<Product[]>(`${environment.apiUrl}/products?available=true`);
  }
  searchProducts(keyword:string) : Observable<Product[]>{
    return this.http.get<Product[]>(`${environment.apiUrl}/products?name_like=${keyword}`);
  }
  select(product:Product) : Observable<Product>{
    product.selected=!product.selected;
    return this.http.put<Product>(`${environment.apiUrl}/products/${product.id}`,product);
  }
  deleteProduct(product:Product) : Observable<void>{
    product.selected=!product.selected;
    return this.http.delete<void>(`${environment.apiUrl}/products/${product.id}`);
  }
  save(product:Product) : Observable<Product>{
    return this.http.post<Product>(`${environment.apiUrl}/products/`,product);
  }
  getProduct(id:number) : Observable<Product>{
    return this.http.get<Product>(`${environment.apiUrl}/products/${id}`);
  }
  updateProduct(product:Product) : Observable<Product>{
    return this.http.put<Product>(`${environment.apiUrl}/products/${product.id}`,product);
  }

}
