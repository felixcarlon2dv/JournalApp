import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Google } from "@mui/icons-material";
import { Alert, Button, Grid2, Link, TextField, Typography } from "@mui/material";
import { AuthLayout } from '../layout/AuthLayout';
import { useForm } from '../../hooks';
import { checkingAuthentication, startGoogleSignIn, startEmailPasswordSignIn } from '../../store/auth';

const formData = {
    email: '',
    password: '',
  };

const formValidations = {
    email: [ (value) => value.includes('@'), 'El correo debe incluir un @'],
    password: [ (value) => value.length >= 6, 'El password debe tener 6 o mas caracteres'],
  }

export const LoginPage = () => {

  const dispatch = useDispatch();
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { status, errorMessage } = useSelector( state => state.auth );
  const isAuthenticated = useMemo( () => status === 'checking', [status] );
  
  const { formState, email, emailValid, password, passwordValid, isFormValid, onInputChange } 
  = useForm(formData, formValidations);



  const onSubmit = ( event ) => {
    event.preventDefault();
    setFormSubmitted (true);

    console.log({ email, password, isFormValid, emailValid, passwordValid });

    if( !isFormValid ) return;
    dispatch( startEmailPasswordSignIn ({ email, password }) );

  };

  const onGoogleSignIn = () => {
    console.log('onGoogleSignIn')

    dispatch( startGoogleSignIn() );

  };


  return (
   
        <AuthLayout title='Login'>

          <form onSubmit={ onSubmit } className='animate__animated animate__fadeIn animate__faster'>
            <Grid2 container>

              <Grid2 size={{ xs: 12, md: 12 }} sx={{ mt: 2 }}>
                <TextField 
                  label="Correo" 
                  type="email" 
                  placeholder="correo@google.com" 
                  fullWidth
                  name="email"
                  value={ email }
                  onChange={ onInputChange }
                  error= { !!emailValid && formSubmitted }
                  helperText={ emailValid }
                />
              </Grid2>
  
              <Grid2 size={{ xs: 12, md: 12 }} sx={{ mt: 2 }}>
                <TextField 
                  label="Contraseña" 
                  type="password" 
                  placeholder="contraseña" 
                  fullWidth
                  name="password"
                  value={ password }
                  onChange={ onInputChange }
                  error= { !!passwordValid && formSubmitted }
                  helperText={passwordValid}
                />
              </Grid2>

              <Grid2 container size={12} spacing={ 2 } sx={{ mb: 2, mt: 1  }}>

                <Grid2 
                  size={{ xs: 12, md: 12}}
                  display={ !!errorMessage ? '' : 'none'} >
                  <Alert severity="error" >{errorMessage}</Alert>
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6}} >
                  <Button 
                    type='submit'
                    disabled={ isAuthenticated }
                    variant='contained' 
                    fullWidth >
                    Login
                  </Button>
                </Grid2>

                <Grid2 size={{ xs: 12, md: 6 }} >
                  <Button
                    disabled={ isAuthenticated } 
                    variant='contained' 
                    fullWidth
                    onClick={ onGoogleSignIn } >
                    <Google/>
                    <Typography sx={{ ml: 1 }} >Google</Typography>
                  </Button>
                </Grid2>
                
              </Grid2>

              <Grid2 size={{ xs: 12, md: 12}} container direction='row' justifyContent='end'>
                <Link component={ RouterLink } color='inherit' to="/auth/register">
                  Crear una cuenta
                </Link>
              </Grid2>

            </Grid2>
          </form>
        </AuthLayout>
  )
}
