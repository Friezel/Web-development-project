import { EnvironmentInjector, inject, runInInjectionContext, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarief } from './tarief';
import { collectionData,collection, CollectionReference, Firestore, DocumentReference } from '@angular/fire/firestore';
import { doc, updateDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { Storage } from '@angular/fire/storage';

@Service()
export class DatabaseService {
    private db = inject(Firestore);
    private injector = inject(EnvironmentInjector);
    private storage = inject(Storage);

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
    async uploadFile(path:string,file:File): Promise<string>{
        return runInInjectionContext(this.injector,async()=>{
            const storageRef = ref(this.storage,path);
            const task = uploadBytesResumable(storageRef,file);
            await task;
            return runInInjectionContext(this.injector,async()=>{
                const url = await getDownloadURL(storageRef);
                return url;
            })
        })
    }
    createFileId(){
        return runInInjectionContext(this.injector,()=>{
            return doc(collection(this.db,'id')).id;
        })
    }
}
