import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { FirebaseAuth } from './config';
//import firebase from 'firebase/compat/app';



const googleProvider = new GoogleAuthProvider();


export const signInWithGoogle = async() => {
    try {
        
        const result = await signInWithPopup( FirebaseAuth, googleProvider );
        //const credentials = GoogleAuthProvider.credentialFromResult( result );
        const { displayName, email, photoURL, uid } = result.user;

        return {
            ok: true,
            //user info
            displayName, email, photoURL, uid,
        }



    } catch (error) {
        console.log( error );

        const errorCode = error.code;
        const errorMessage = error.message;

        return {
            ok: false,
            errorMessage,
        }
    }
}

export const registerUserWithEmailPassword = async({ email, password, displayName }) => {

    try {
        

        const resp = await createUserWithEmailAndPassword( FirebaseAuth, email, password ); //funcion reservada de firebase
        const { uid, photoURL } = resp.user;
        await updateProfile( FirebaseAuth.currentUser, { displayName } );


        return {
            ok: true,
            uid, photoURL, email, displayName
        }


    } catch (error) {
        console.log(error);
        return { ok: false, errorMessage: error.message }
    }
}

export const signInWithEmailPassword = async({ email, password }) => {
    //! signInWithEmailAndPassword  para loguearse en firebase
    try {
        const result = await signInWithEmailAndPassword( FirebaseAuth, email, password );
        const { displayName, photoURL, uid } = result.user;

        return {
            ok: true,
            uid, photoURL, email, displayName
        }
        
    } catch (error) {
        console.log( error.code );

        const errorCode = error.code;
        const errorMessage = error.message;


        return {
            ok: false,
            errorMessage,
            errorCode
        }
        
    }
}

export const logoutFirebase = async() => {

    return await FirebaseAuth.signOut();
}