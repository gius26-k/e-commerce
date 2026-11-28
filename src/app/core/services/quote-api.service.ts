import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface QuoteSubmission {
  plate: string;
  vin: string;
  partDescription: string;
  condition: string;
  name: string;
  phone: string;
  attachment: File | null;
}

@Injectable({ providedIn: 'root' })
export class QuoteApiService {
  private readonly http = inject(HttpClient);

  submitQuote(quote: QuoteSubmission): Observable<void> {
    const payload = new FormData();
    payload.append('plate', quote.plate);
    payload.append('vin', quote.vin);
    payload.append('partDescription', quote.partDescription);
    payload.append('condition', quote.condition);
    payload.append('name', quote.name);
    payload.append('phone', quote.phone);
    if (quote.attachment) {
      payload.append('attachment', quote.attachment, quote.attachment.name);
    }

    return this.http.post<void>('/api/quotes', payload);
  }
}
