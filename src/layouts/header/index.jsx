import { Link } from 'react-router-dom';

import './index.css';

import BarberLogo from '../../assets/BarberLogo.png'
import UserLogo from '../../assets/UserLogo.svg'

export const Header = () => {
    return (
        <div className='header-container'>
            <div className="header-actions">
                <img 
                    src={BarberLogo} 
                    height={'100%'} 
                    width={'80rem'} 
                />
                <Link to="/reserve">Reserve</Link>
            </div>
            <nav>
                <Link to="/">                
                    <img src={UserLogo} width={25} />
                </Link> 
            </nav>
        </div>
    )
}