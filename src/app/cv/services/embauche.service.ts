import { Injectable, signal } from '@angular/core';
import { Cv } from '../model/cv';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  private readonly _embauchees = signal<Cv[]>([]);

  readonly embauchees = this._embauchees.asReadonly();

  constructor() {}

  /**
   *
   * Retourne la liste des embauchees
   *
   * @returns CV[]
   *
   */
  getEmbauchees(): Cv[] {
    return [...this._embauchees()];
  }

  /**
   *
   * Embauche une personne si elle ne l'est pas encore
   * Sinon il retourne false
   *
   * @param cv : Cv
   * @returns boolean
   */
  embauche(cv: Cv): boolean {
    if (!this.embauchees().some((embauchee) => embauchee.id === cv.id)) {
      this._embauchees.update((liste) => [...liste, cv]);
      return true;
    }
    return false;
  }
}
