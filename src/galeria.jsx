import './galeria.css';
function galeria( {data} ) {
      const lista = [];
    return (
        <>
        <h1>Kategorie zdjec</h1>
           <div className="categories"> 
                <div className="form-check form-switch"  >
                    <input type="checkbox" className="form-check-input" id="samochody" value="samochody" />
                    <label for="samochody" className="form-check-label">Samochody</label>
                </div>
                <div className="form-check form-switch"  >
                    <input type="checkbox" className="form-check-input" id="zwierzeta" value="zwierzeta" />
                    <label htmlFor="zwierzeta" className="form-check-label">Zwierzęta</label>
                </div>
                <div className="form-check form-switch"  >
                    <input type="checkbox" className="form-check-input" id="kwiaty" value="kwiaty" />
                    <label htmlFor="kwiaty" className="form-check-label">Kwiaty</label>
                </div>
            </div>
        <div id="gallery">

          


         {data.map(
        (item) =>
            <> 
            <div className="article">
            <img alt={item.alt} src={item.filename}></img>
            <p>Pobrań: {item.downloads}</p>
            <button type="button" class="btn btn-success">Pobierz</button>
            </div>
            </>      
         )}
        </div>
        </>
    )

}
export default galeria;