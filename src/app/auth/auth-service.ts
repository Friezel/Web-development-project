import { EnvironmentInjector, Service,inject, runInInjectionContext } from '@angular/core';
import { Auth, createUserWithEmailAndPassword } from '@angular/fire/auth';


@Service()
export class AuthService {
    private auth = inject(Auth);
    private injector = inject(EnvironmentInjector);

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
}
