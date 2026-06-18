import { useEffect, useState } from "react";
import useMarkers from "../../../Hooks/useMarkers";

import './MarkerForm.css';

const CATEGORIES = [
        {
            id: 'general',
            value: 'Geral'
        },
        {
            id: 'fun',
            value: 'Diversão'
        },
        {
            id: 'business',
            value: 'Negócios'
        },
        {
            id: 'home',
            value: 'Casa'
        },
    ];

function MarkerForm() {
    const {
        pendingMarker,
        setPendingMarker,
        addMarker,
        clearPendingMarker
    } = useMarkers();

    return (
        <form className="marker-form">
            <p className="form-title"><b>Adicionar marcador nas coordenadas:</b></p>
            <div className="form-coords">
                <p><b>Latitude:</b> {pendingMarker.lat}</p>
                <p><b>Longitude:</b> {pendingMarker.lng}</p>
            </div>

            <section className="section-form">
                <label htmlFor="marker-title">Título do marcador</label>
                <input
                    id="marker-title"
                    type="text"
                    value={pendingMarker.title}
                    onChange={(e) => setPendingMarker(
                        prev => ({...prev, title: e.target.value})
                    )}
                />

                <label htmlFor="marker-description">Descrição do marcador</label>
                <textarea
                    id="marker-description"
                    value={pendingMarker.description}
                    onChange={(e) => setPendingMarker(
                        prev => ({...prev, description: e.target.value})
                    )}
                />

                <label htmlFor="marker-category">Categoria do marcador</label>
                <select
                    id="marker-category"
                    value={pendingMarker.category.id ?? 'general'}
                    onChange={(e) => {
                        const category = CATEGORIES.find(
                            c => c.id === e.target.value
                        );

                        setPendingMarker(prev => ({
                            ...prev,
                            category
                        }));
                    }}
                >
                    {
                        CATEGORIES.map(category => (
                            <option value={category.id} key={category.id}>{category.value}</option>
                        ))
                    }
                </select>
            </section>

            <div className="button-div">
                <button type="button" onClick={clearPendingMarker}>
                    Cancelar
                </button>

                <button type="submit" onClick={
                    (e) => {
                        e.preventDefault();
                        addMarker();
                    }}
                >
                    Adicionar
                </button>
            </div>
            
        </form>
    );
}

export default MarkerForm;