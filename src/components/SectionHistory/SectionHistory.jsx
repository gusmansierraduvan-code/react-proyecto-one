import "./SectionHistory.css";

const Historia = () => {
    return(
        <div className="historia">
            <div className="section-icon">📚</div>
            <h3>Del Concepto al Éxito</h3>
            <p>Conoce el fascinante viaje de React desde sus inicios en Facebook hasta convertirse en la librería más influyente del desarrollo web moderno. Desde su revolucionario Virtual DOM hasta la adopción global por millones de desarrolladores, React ha redefinido completamente cómo pensamos sobre la construcción de aplicaciones interactivas y dinámicas.</p>
            <ul className="timeline-list">
                <li>2011: Nace la Innovación</li>
                <li>2013: Open Source al Mundo</li>
                <li>Hoy: Liderazgo Global</li>
            </ul>
        </div>
    )
};

export default Historia;