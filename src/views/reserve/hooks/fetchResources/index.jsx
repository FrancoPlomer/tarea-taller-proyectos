import { useEffect, useMemo, useState } from "react";


export const useFetchResources = _ => {
    const [reserves, setReserves] = useState([]);
    const [services, setServices] = useState([]);
    const [profesionals, setProfesionals] = useState([]);
    const [fetching, setFetching] = useState(false);
    
    const getReserves = _ => (
        fetch('http://localhost:3001/turnos')
        .then( async res => {
            const response = await res.text();
            setReserves(
                !response.trim() ? 
                null : 
                JSON.parse(response)
            );  
        })
    );

    const getServices = _ => (
        fetch('http://localhost:3001/servicios')
        .then( async res => {
            const response = await res.text();
            setServices(
                !response.trim() ? 
                null : 
                JSON.parse(response)
            );  
        })
    );

    const getProfesionals = _ => (
        fetch('http://localhost:3001/profesionales')
        .then( async res => {
            const response = await res.text();
            setProfesionals(
                !response.trim() ? 
                null : 
                JSON.parse(response)
            );  
        })
    );

    const handleFetch = async _ => {
        try {
            setFetching(true);
            await Promise.all([ getReserves(), getServices(), getProfesionals() ]);
            setFetching(false);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        handleFetch();
    }, [])

    const isFetching = useMemo(() => fetching, [fetching])

    return {
        reserves,
        services,
        handleFetch,
        profesionals,
        isFetching
    }
}