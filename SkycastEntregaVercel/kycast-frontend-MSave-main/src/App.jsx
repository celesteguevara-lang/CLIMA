import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

function App() {
  const [paises, setPaises] = useState([]);
  const [paisId, setPaisId] = useState('');
  const [comparacion, setComparacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const paisSeleccionado = useMemo(
    () => paises.find((pais) => String(pais.id) === String(paisId)),
    [paises, paisId],
  );

  useEffect(() => {
    const cargarPaises = async () => {
      try {
        setCargando(true);
        const response = await fetch(`${API_URL}/clima/list`);

        if (!response.ok) {
          throw new Error('No se pudo obtener la lista de países.');
        }

        const data = await response.json();
        const listaOrdenada = [...data].sort((a, b) => a.nombre.localeCompare(b.nombre));

        setPaises(listaOrdenada);
        setPaisId(String(listaOrdenada[0]?.id || ''));
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarPaises();
  }, []);

  useEffect(() => {
    if (!paisId) return;

    const cargarComparacion = async () => {
      try {
        setError('');
        setCargando(true);
        const response = await fetch(`${API_URL}/comparacion/nicaragua/${paisId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'No se pudo obtener la comparación.');
        }

        setComparacion(data);
      } catch (err) {
        setComparacion(null);
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarComparacion();
  }, [paisId]);

  const renderClima = (titulo, datos, destacado = false) => (
    <article className={`weather-card ${destacado ? 'weather-card-primary' : ''}`}>
      <span className="card-label">{titulo}</span>
      <div className="card-header">
        {datos?.icono && <img src={datos.icono} alt="" className="weather-icon" />}
        <div>
          <h3>{datos?.pais || 'Sin datos'}</h3>
          <p>{datos?.capital}</p>
        </div>
      </div>
      <strong className="temperature">{datos?.temperaturaTexto || '--°C'}</strong>
      <p className="description">{datos?.descripcion || 'Clima no disponible'}</p>
      <dl className="metric-list">
        <div>
          <dt>Hora local</dt>
          <dd>{datos?.hora || '--'}</dd>
        </div>
        <div>
          <dt>Zona horaria</dt>
          <dd>{datos?.zonaHoraria || '--'}</dd>
        </div>
        <div>
          <dt>Humedad</dt>
          <dd>{datos?.humedad ? `${datos.humedad}%` : '--'}</dd>
        </div>
      </dl>
    </article>
  );

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <nav className="topbar">
          <div className="brand-mark">SKYCAST</div>
          <a href={`${API_URL.replace('/api', '')}/api-docs`} target="_blank" rel="noreferrer">
            API Docs
          </a>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Microservicios de clima y tiempo</p>
          <h1>Comparador profesional contra Nicaragua</h1>
          <p className="hero-copy">
            Selecciona un país y consulta temperatura, hora local, clima actual y diferencia horaria con Nicaragua.
          </p>

          <form className="country-form">
            <label htmlFor="pais">País a consultar</label>
            <div className="select-row">
              <select
                id="pais"
                value={paisId}
                onChange={(event) => setPaisId(event.target.value)}
                disabled={cargando && paises.length === 0}
              >
                {paises.map((pais) => (
                  <option key={pais.id} value={pais.id}>
                    {pais.nombre} - {pais.capital}
                  </option>
                ))}
              </select>
              <span className="status-pill">{cargando ? 'Consultando API' : 'Datos en tiempo real'}</span>
            </div>
          </form>
        </div>
      </section>

      <section className="comparison-section">
        {error && <div className="alert">{error}</div>}

        <div className="section-heading">
          <div>
            <span className="eyebrow">Resultado</span>
            <h2>{paisSeleccionado ? `${paisSeleccionado.nombre} vs Nicaragua` : 'Comparación'}</h2>
          </div>
          <div className="difference-box">
            <span>Diferencia horaria</span>
            <strong>{comparacion?.diferenciaHoraria?.descripcion || '--'}</strong>
          </div>
        </div>

        <div className="cards-grid">
          {renderClima('País seleccionado', comparacion?.paisSeleccionado, true)}
          {renderClima('Referencia obligatoria', comparacion?.nicaragua)}
        </div>

        <div className="architecture-strip">
          <div>
            <strong>Frontend React</strong>
            <span>consume REST API</span>
          </div>
          <div>
            <strong>API Gateway Express</strong>
            <span>expone Swagger</span>
          </div>
          <div>
            <strong>Servicio de clima</strong>
            <span>OpenWeather</span>
          </div>
          <div>
            <strong>Servicio de tiempo</strong>
            <span>Intl TimeZone</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
