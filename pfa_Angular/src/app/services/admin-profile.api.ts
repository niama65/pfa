import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AdminReadDto } from '../dto/admin/admin-read.dto';
import { AdminUpdateDto } from '../dto/admin/admin-update.dto';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminProfileApi {
  constructor(private http: HttpClient) {}

  getProfile(id: number): Observable<AdminReadDto> {
    return this.http.get<AdminReadDto>(`/api/admin/profile/${id}`);
  }

  updateProfile(id: number, dto: AdminUpdateDto): Observable<{ message: string; admin: AdminReadDto }> {
    return this.http.put<{ message: string; admin: AdminReadDto }>(`/api/admin/profile/${id}`, dto);
  }
}
