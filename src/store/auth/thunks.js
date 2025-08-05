import { logoutFirebase, registerUserWithEmailPassword, signInWithEmailPassword, signInWithGoogle } from "../../firebase/providers";
import { checkingCredentials, login, logout } from "./authSlice";

export const checkingAuthentication = ( email, password ) => {
    return async ( dispatch ) => {
        dispatch( checkingCredentials() );
    }
}

export const startGoogleSignIn = () => {
    return async ( dispatch ) => {
        dispatch ( checkingCredentials() );
        const result = await signInWithGoogle();
        console.log( {result} );

        if ( !result.ok ) { return dispatch( logout() ) };
        dispatch( login(result) );
        //result.ok ? dispatch( login(result) ) : dispatch( logout( result.errorMessage ) );
        //dispatch( login() );
    }
}

export const startCreatingUserWithEmailPassword = ({ email, password, displayName }) => {
    return async( dispatch ) => {
        dispatch ( checkingCredentials() );

        const { ok, uid, photoURL, errorMessage } = await registerUserWithEmailPassword({ email, password, displayName });
        if ( !ok ) return dispatch( logout({ errorMessage }) );

        dispatch( login({ uid, displayName, email, photoURL }) );


    }
}

export const startEmailPasswordSignIn = ({ email, password }) => {
    return async( dispatch ) => {

        dispatch ( checkingCredentials() );
        const result = await signInWithEmailPassword({ email, password });

         if (result.errorCode === 'auth/invalid-credential') {
            result.errorMessage = 'El usuario o contraseña no existen';
        }

        if ( !result.ok ) { return dispatch( logout(result) ) };
        dispatch( login(result) );

    }
}

export const starLogout = () => {
    return async( dispatch ) => {
        await logoutFirebase();
        dispatch( logout() );
    }
}