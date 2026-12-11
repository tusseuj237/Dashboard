export interface cotisation{
    id:number;
    membreId:number;
    montant:number;
    datepPaiement:string;
    mois:string;
    status:'payee' | 'impayer';
    ModePaiement: string;
}
export type ModePaiement = 'especes' ;'Orange Money'; 'MTN Money' ;