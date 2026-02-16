import './SectionFeatures.css';

const Caracteristicas = () => {
    return(
        <div className="caracteristicas">
            <div className="section-icon">⚡</div>
            <h3>Poder del UI Moderno</h3>
            <p>Descubre cómo React revoluciona la forma en que construimos interfaces. Con su arquitectura basada en componentes, reactividad en tiempo real y excelente manejo del estado, puedes crear experiencias de usuario fluidas, escalables y extremadamente eficientes que cautivan a millones de usuarios.</p>
            <ul className="features-list">
                <li>Componentes Reutilizables</li>
                <li>Virtual DOM Ultrarrápido</li>
                <li>Ecosistema Poderoso</li>
            </ul>
        </div>
    )
};

export default Caracteristicas;