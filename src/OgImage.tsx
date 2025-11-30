export default function OgImage() {
  return (
    <div style={{
      width: '1200px',
      height: '630px',
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
      color: 'white',
      padding: '60px',
      position: 'relative'
    }}>
      <div style={{
        width: '120px',
        height: '120px',
        background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
        borderRadius: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '56px',
        fontWeight: 'bold',
        color: 'white',
        marginBottom: '50px',
        boxShadow: '0 20px 60px rgba(6, 182, 212, 0.4)'
      }}>
        NL
      </div>
      <h1 style={{
        fontSize: '72px',
        fontWeight: '800',
        textAlign: 'center',
        lineHeight: '1.2',
        marginBottom: '40px',
        letterSpacing: '-0.02em',
        margin: '0 0 40px 0'
      }}>
        Crea una app web para tu empresa
      </h1>
      <div style={{
        color: '#06b6d4',
        fontSize: '56px',
        fontWeight: '700',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        Incrementa tu ganancia en un 100% más
      </div>
      <div style={{
        fontSize: '28px',
        textAlign: 'center',
        color: '#cbd5e1',
        lineHeight: '1.5',
        maxWidth: '1000px'
      }}>
        Creamos aplicaciones web en tiempo récord con tarifas accesibles. Trabajamos con empresas de distintas ciudades al rededor de todo Uruguay.
      </div>
    </div>
  );
}
