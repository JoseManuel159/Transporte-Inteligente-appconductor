// src/app/services/firebase.service.ts
import { Injectable } from '@angular/core';
import { initializeApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAnalytics, Analytics } from 'firebase/analytics';
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  app: FirebaseApp;
  firestore: Firestore;
  analytics?: Analytics;

  constructor() {
    this.app = initializeApp(environment.firebaseConfig);
    this.firestore = getFirestore(this.app);

    if (!environment.production) {
      this.analytics = getAnalytics(this.app);
    }
  }
}
