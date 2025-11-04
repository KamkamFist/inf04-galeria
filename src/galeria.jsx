import React, { useState, useEffect } from 'react';

import './galeria.css';
function Galeria({ data }) {

    const [flowers, setFlowers] = useState(true);
    const [cars, setCars] = useState(true);
    const [animals, setAnimals] = useState(true);

    // lokalna kopia danych — nie mutujemy props
    const [items, setItems] = useState(() => data || []);

    useEffect(
        // 1.
        () => {
        setItems(data || []);
    }, 
    // 2.
    [data]);

    const filtered = items.filter((item) => {
        if (item.category === 1 && flowers) return true;
        if (item.category === 2 && animals) return true;
        if (item.category === 3 && cars) return true;
        return false;
    });

    function handleDownloads(id){
        setItems(prev =>
            prev.map(x =>
                x.id === id ? { ...x, downloads: (x.downloads || 0) + 1 } : x
            )
        );
    }

    return (
        <>
            <h1>Kategorie zdjęć</h1>
            <div className="categories">
                <div className="form-check form-switch"  >
                    <input type="checkbox" checked={cars} onChange={(e) => setCars(e.target.checked)} className="form-check-input" id="samochody" value="samochody" />
                    <label htmlFor="samochody" className="form-check-label" >Samochody</label>
                </div>
                <div className="form-check form-switch"  >
                    <input type="checkbox" checked={animals} onChange={(e) => setAnimals(e.target.checked)} className="form-check-input" id="zwierzeta" value="zwierzeta" />
                    <label htmlFor="zwierzeta" className="form-check-label">Zwierzęta</label>
                </div>
                <div className="form-check form-switch"  >
                    <input type="checkbox" checked={flowers} onChange={(e) => setFlowers(e.target.checked)} className="form-check-input" id="kwiaty" value="kwiaty" />
                    <label htmlFor="kwiaty" className="form-check-label">Kwiaty</label>
                </div>
            </div>
            <div id="gallery">
                {filtered.map((item) =>
                    <div className="article" key={item.id ?? item.filename}>
                        <img alt={item.alt || ''} src={item.filename}></img>
                        <p>Pobrań: {item.downloads || 0}</p>
                        <button type="button" className="btn btn-success" onClick={() => handleDownloads(item.id)}>Pobierz</button>
                    </div>
                )}
            </div>
        </>
    )

}
export default Galeria;