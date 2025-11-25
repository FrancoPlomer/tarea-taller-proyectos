import { Link } from 'react-router-dom';

import './index.css';

import BarberLogo from '../../assets/BarberLogo.png'
import UserLogo from '../../assets/UserLogo.svg'
import { useContext } from 'react';
import { UserContext } from '../../context';

export const Header = () => {
    const { user } = useContext( UserContext );
    return (
        <div className='header-container'>
            <div className="header-actions">
                <img 
                    src={BarberLogo} 
                    height={'100%'} 
                    width={'80rem'} 
                />
                {
                    Boolean(user?.nombre) &&
                    <Link to="/reserve">Reserve</Link>
                }
            </div>
            <div className='user-items-container'>
                <span>{user?.nombre}</span>
                <img src={UserLogo} width={25} />
            </div>
        </div>
    )
}