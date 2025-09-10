import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UrlService {
  apiUrl = 'https://tinyurlapi20250909233539-beddhwamb5eygxch.canadacentral-01.azurewebsites.net/'; // replace with your backend API

  constructor(private http: HttpClient) {}

  createUrl(longUrl: string, isPrivate: boolean): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, { longUrl, isPrivate });
  }

  getPublicUrls(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/public`);
  }

  searchUrl(shortCode: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/search/${shortCode}`);
  }

  deleteUrl(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
