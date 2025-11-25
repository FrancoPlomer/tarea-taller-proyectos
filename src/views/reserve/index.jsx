import { useContext, useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

import './index.css';
import { UserContext } from '../../context';
import { useNavigate } from 'react-router-dom';
import { useFetchResources } from './hooks';

export const Reserve = () => {
    const navigate = useNavigate();
    const { user } = useContext( UserContext );
    const {
        reserves,
        services,
        handleFetch,
        profesionals,
        isFetching
    } = useFetchResources();

    const [reserveDate, onChange] = useState(new Date());
    const [newReserve, setNewReserve] = useState({
        id_profesional: '',
        id_servicio: '',
    });
    
    const handleInputElements = e => setNewReserve({
        ...newReserve,
        [e.target.name]: e.target.value
    })

    const handleNewReserve = async _ => {
        const reserveDateFormat = 
            String(reserveDate.getDate()).length === 2 ? 
            reserveDate.getDate() : 
            `0${reserveDate.getDate()}`;

        await fetch('http://localhost:3001/turnos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id_cliente: user.id_cliente,
                id_profesional: newReserve.id_profesional,
                id_servicio: newReserve.id_servicio,
                fecha: `${reserveDateFormat}/${reserveDate.getMonth() + 1}/${reserveDate.getFullYear()}` 
            })
        }).then( res => {
            if(res.ok) alert('turno agregado');
            handleFetch();
        }).catch( err => console.error(err) );
    }
    
    useEffect(() => {
        if(!user?.nombre) navigate('/')
    }, [])

    return (
        <div className='card-container-construct'>
            {
                (
                    services?.length &&
                    profesionals?.length &&
                    !isFetching
                ) ?
                <div class="card card-reserve-container">
                    <div class="card-body card-body-container-reserve">
                        <p>Reserva tu turno</p>
                        <select name='id_servicio' class="form-select" aria-label="Default select example" onChange={handleInputElements}>
                            {
                                services.map( 
                                    service => 
                                        <option key={service.id_servicio} value={service.id_servicio}>{service.nombre}</option>
                                )
                            }
                        </select>
                        <select name='id_profesional' class="form-select" aria-label="Default select example" onChange={handleInputElements}>
                            {
                                profesionals.map( 
                                    profesional => 
                                        <option key={profesional.id_profesional} value={profesional.id_profesional}>{profesional.nombre}</option>
                                )
                            }
                        </select>
                        <div className='card-container-calendar'>
                            <Calendar 
                                value={reserveDate}
                                onChange={onChange}
                                tileDisabled={({ date }) => {
                                    if(!reserves?.length) return;
                                    const dateCalendar = 
                                        String(date.getDate()).length === 2 ? 
                                        date.getDate() : 
                                        `0${date.getDate()}`;

                                    const fullDate = `${dateCalendar}/${date.getMonth() + 1}/${date.getFullYear()}`;

                                    return reserves.some( reserve => reserve.fecha === fullDate);
                                }} 
                            />
                        </div>
                        <button 
                            type="button" 
                            class="btn btn-outline-light"
                            disabled={
                                Object.values(newReserve)
                                    .filter(Boolean)
                                    .length <= 1
                            }
                            onClick={handleNewReserve}
                        >
                            Reservar
                        </button>
                    </div>
                </div> :
                '...cargando'
            }
        </div>
    )
};