export const MainForm = ({ children, title }) => {
  return (
    <form style={{
      width: '100%',
      maxWidth: '25rem',
      padding: '2.5rem',
      backgroundColor: 'var(--bg-card)',
      borderRadius: '0.75rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
    }}>
      <h1 style={{ textAlign: 'center', fontSize: '1.5rem', color: 'var(--text-main)' }}>
        {title}
      </h1>
      {children}
    </form>
  );
};