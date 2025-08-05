import { useDispatch } from "react-redux";

import { LogoutOutlined, MenuOutlined } from "@mui/icons-material"
import { AppBar, Grid2, IconButton, Toolbar, Typography } from "@mui/material"
import { starLogout } from "../../store/auth";


export const NavBar = ({ drawerWidth = 240 }) => {

    const dispatch = useDispatch();

    const onLogOut = () => {
        dispatch( starLogout() );
    };

  return (
    <AppBar
        position='fixed'
        sx={{ 
            width: { sm: `calc(100% - ${ drawerWidth }px)` },
            ml: { sm: `${ drawerWidth }px` }
        }}
    >
        <Toolbar sx={{ width:'100%' }}>
            <IconButton
                color='inherit'
                edge="start"
                sx={{ mr:2, display: { sm: 'none' } }}
            >
                <MenuOutlined/>
            </IconButton>



            <Grid2 container sx={{ width: '100%' }} 
                    display='flex' 
                    direction='row' 
                    justifyContent='space-between'
                    alignItems='center'>
                <Typography variant='h6' noWrap component='div'> JournalApp </Typography>
                <IconButton color='error' onClick={ onLogOut }>
                    <LogoutOutlined/>
                </IconButton>
            </Grid2>



        </Toolbar>
    </AppBar>
  )
}
