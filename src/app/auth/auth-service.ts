import { EnvironmentInjector, Service,inject,signal, runInInjectionContext, computed } from '@angular/core';
import { Auth, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { User } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { onAuthStateChanged,signInWithEmailAndPassword } from 'firebase/auth';

@Service()
export class AuthService {
    private auth = inject(Auth);
    private injector = inject(EnvironmentInjector);
    private router = inject(Router);
    private user = signal<User | null>(null);
    isLoggedIn = computed(()=>this.user()!=null);

    private ready:Promise<void>;

    constructor(){
        this.ready = new Promise<void>(resolve=>{
            onAuthStateChanged(this.auth,user=>{
                this.user.set(user);
                resolve();
            });
        });
    }
    whenReady():Promise<void>{
        return this.ready;
    }
    getUserName():string|null{
        const currentUser = this.user();
        return currentUser?.email ?? null;
    }

    signup(email:string,passwd:string):Promise<string>{
        return runInInjectionContext(this.injector,()=>{
            return createUserWithEmailAndPassword(this.auth,email,passwd)
            .catch((error:unknown) => {
                console.log(error);
                return error;
            })
            .then(()=>{
                return 'success';
            });
        });
    }
    login(email:string,passwd:string):Promise<boolean>{
        return runInInjectionContext(this.injector,()=>{
            return signInWithEmailAndPassword(this.auth,email,passwd)
            .then(credential=>{
                this.user.set(credential.user);
                return true;
            })
            .catch(
                error=>{
                    console.log(error);
                    return false;
                }
            )
        })
    }
    logout(){
        this.auth.signOut();
        this.user.set(null);
        this.router.navigate([''])
    }

}
