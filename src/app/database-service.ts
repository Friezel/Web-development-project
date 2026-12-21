import { EnvironmentInjector, inject, runInInjectionContext, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarief } from './tarief';
import { collectionData,collection, CollectionReference, Firestore, DocumentReference } from '@angular/fire/firestore';
import { doc, updateDoc } from 'firebase/firestore';

@Service()
export class DatabaseService {
    private db = inject(Firestore);
    private injector = inject(EnvironmentInjector);

    getTarieven():Observable<Tarief[]>{
        return runInInjectionContext(this.injector,()=>{
            const tariefref = collection(this.db,'tarieven') as CollectionReference<Tarief>;
            return collectionData<Tarief>(tariefref);
        });
    }
    updateTarieven(input: Tarief,id: string){
        return runInInjectionContext(this.injector,()=>{
            const tariefref = doc(this.db,'tarieven/'+id) as DocumentReference<Tarief>;
            return updateDoc(tariefref,input);
        })
    }
}
