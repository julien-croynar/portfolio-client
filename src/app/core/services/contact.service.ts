import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  readonly EMAIL = "";
  readonly ITCHIO = "";
  readonly GITHUB = "";
  readonly LINKEDIN = "";
  readonly FIRST_NAME = "";
  readonly LAST_NAME = "";
  readonly FULL_NAME = this.FIRST_NAME +" "+this.LAST_NAME;
  readonly PHONE = "";
  readonly CV = "";
}
