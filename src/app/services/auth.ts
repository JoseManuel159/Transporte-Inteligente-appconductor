import { Injectable, inject } from '@angular/core';
import { Firestore, collection, getDocs, query, where } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private firestore = inject(Firestore); // ahora Firestore está disponible

  async loginConductor(correo: string, contrasena: string): Promise<any> {
    const unidadesRef = collection(this.firestore, 'unidades');
    const q = query(
      unidadesRef,
      where('conductor.correo', '==', correo),
      where('conductor.contrasena', '==', contrasena)
    );
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data();
    }

    return null;
  }
}
