import { useState } from 'react';
import Calendar from 'react-calendar';

import './index.css';
export const Reserve = () => {
    const [value, onChange] = useState(new Date());
    return (
        <div className='card-container-construct'>
            <div class="card card-reserve-container">
                <div class="card-body card-body-container-reserve">
                    <p>Reserva tu turno</p>
                    <div className='card-container-calendar'>
                        <Calendar onChange={onChange} value={value} />
                    </div>
                    <button type="button" class="btn btn-outline-light">Reservar</button>
                </div>
            </div>
        </div>
    )
};