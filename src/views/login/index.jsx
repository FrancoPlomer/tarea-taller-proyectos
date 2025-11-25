import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './index.css';

import UserLogo from '../../assets/UserLogo.svg'
import { UserContext } from '../../context';

export const Login = () => {

    const navigate = useNavigate();
    const { handleUser } = useContext( UserContext );

    const [disabledbtn, setDisabledbtn] = useState(true);
    const [userCredentials, setUserCredentials] = useState({
        Username: '',
        Password: '',
        Email: ''
    });

    const handleChange = e => setUserCredentials({
        ...userCredentials,
        [e.target.name]: e.target.value
    });

    const createNewUser = async _ => {
        const userLogged = await fetch('http://localhost:3001/clientes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: userCredentials.Username,
                contraseña: userCredentials.Password,
                correo: userCredentials.Email
            })
        }).then( async res => {
            const response = await res.text();
            return !response.trim() ? 
                null : 
                JSON.parse(response)
        });

        console.log(userLogged)
        if(userLogged) { 
            handleUser(userLogged.result);
            navigate('/reserve')
        };
    }

    const handleSubmit = async _ => {
        const finduser = await fetch('http://localhost:3001/searchClient', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: userCredentials.Username,
                correo: userCredentials.Email
            })
        })
            .then( async res => {
                const response = await res.text();
                if(!response.trim()) return null;
                return JSON.parse(response);
            })
        
        if(finduser?.value) {
            alert(`${finduser.value} already exists`)
            return;
        }
        
        createNewUser();
    }

    useEffect(() => {
        setDisabledbtn(
            Object.values(userCredentials).some( usr => usr === '' )
        );
    }, [userCredentials.Username, userCredentials.Password])
    

    return (
        <div className='login-container'>
            <div class="card card-login-container">
                <div class="card-body">
                    <p>Inicia sesion en tu cuenta</p>
                </div>
                <img src={UserLogo} width={100} />
                <div className='card-input-groups'>
                    <div class="input-group flex-nowrap card-input-user">
                        <span class="input-group-text" id="addon-wrapping">@</span>
                        <input type="text" class="form-control" placeholder="Correo electronico" name="Email" onChange={handleChange} />
                    </div>
                    <div class="input-group flex-nowrap card-input-user">
                        <span class="input-group-text" id="addon-wrapping">@</span>
                        <input type="text" class="form-control" placeholder="Nombre de usuario" name="Username" onChange={handleChange} />
                    </div>
                    <div class="input-group flex-nowrap card-input-password">
                        <span class="input-group-text" id="addon-wrapping">#</span>
                        <input type="password" class="form-control" placeholder="Contraseña" name="Password" onChange={handleChange} />
                    </div>
                    <button disabled={disabledbtn} type="button" class="btn btn-outline-light" onClick={handleSubmit}>Iniciar sesion</button>
                </div>
            </div>
        </div>
    )
};