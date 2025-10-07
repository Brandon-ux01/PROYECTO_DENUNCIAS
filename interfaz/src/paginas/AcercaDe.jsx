import React from 'react';

const AcercaDe = () => {
  return (
    <div className="pagina-acerca-de">
      <h1>Acerca del Proyecto</h1>
      
      <section className="seccion-info">
        <h2>📋 Descripción</h2>
        <p>
          Sistema de denuncias ciudadanas para reportar y dar seguimiento a problemas 
          urbanos como baches, falta de alumbrado público, acumulación de basura, entre otros.
        </p>
      </section>

      <section className="seccion-info">
        <h2>🎯 Objetivos</h2>
        <h3>Objetivo General:</h3>
        <p>
          Crear una plataforma web que permita reportar incidencias urbanas y dar 
          seguimiento a su resolución.
        </p>
        
        <h3>Objetivos Específicos:</h3>
        <ul>
          <li>Registro de ciudadanos y autoridades</li>
          <li>Registro de denuncias con fotos y geolocalización</li>
          <li>Seguimiento del estado de denuncia</li>
          <li>Tablero de control para autoridades</li>
          <li>Estadísticas de incidencias resueltas</li>
        </ul>
      </section>

      <section className="seccion-info">
        <h2>🌍 ODS Relacionados</h2>
        <div className="ods-container">
          <div className="ods-card">
            <h3>ODS 11: Ciudades y Comunidades Sostenibles</h3>
            <p>
              Contribuye a lograr que las ciudades sean más inclusivas, seguras, 
              resilientes y sostenibles mediante la mejora de servicios urbanos.
            </p>
          </div>
          <div className="ods-card">
            <h3>ODS 16: Paz, Justicia e Instituciones Sólidas</h3>
            <p>
              Fortalece la confianza ciudadana en las instituciones mediante 
              transparencia y seguimiento de soluciones a problemas urbanos.
            </p>
          </div>
        </div>
      </section>

      <section className="seccion-info">
        <h2>⚙️ Funcionalidades</h2>
        <ul>
          <li>✅ Registro de ciudadanos y autoridades</li>
          <li>✅ Denuncias con fotos y geolocalización</li>
          <li>✅ Seguimiento del estado de denuncia</li>
          <li>✅ Tablero de control para autoridades</li>
          <li>✅ Estadísticas de incidencias resueltas</li>
        </ul>
      </section>

      <section className="seccion-info">
        <h2>👥 Equipo</h2>
        <p>Desarrollado como proyecto de ciudades sostenibles - 2025</p>
      </section>
    </div>
  );
};

export default AcercaDe;