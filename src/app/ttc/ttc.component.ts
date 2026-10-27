import { Component, signal, computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ttc',
  styleUrl: './ttc.component.css',
  templateUrl: './ttc.component.html',
  standalone:true
})
export class TtcComponent {

  prixHT=signal(0);
  quantite=signal(1);
  tva=signal(18);

  prixUnitaireTTC=computed(()=>this.prixHT()*(1+this.tva()/100));

  sousTotalTTC = computed(()=> this.prixUnitaireTTC()*this.quantite());


  tauxRemise=computed(()=> {
    const q = this.quantite();

    if(q>15)return 0.3 ;
    if(q>= 10)return 0.2;

    return 0;
  });

  montantRemise = computed(()=> this.sousTotalTTC()*this.tauxRemise());


  totalTTC=computed(()=> this.sousTotalTTC()-this.montantRemise());

  //garntir que la quantité est toujour sup à 1
  modifierQuantite(valeur:string){
    const nombre = Number(valeur);
    this.quantite.set(
      Number.isFinite(nombre)?Math.max(1,Math.floor(nombre)):1
    );
  }
}
