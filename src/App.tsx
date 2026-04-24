import './styles/global.css';
import { Mail, Lock } from 'lucide-react';
import { Container } from './components/Container';
import { MainForm } from './components/MainForm';
import { DefaultInput } from './components/DefaultInput';
import { DefaultButton } from './components/DefaultButton';

function App() {
  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login disparado!");
  };

  return (
    <Container>
      <MainForm title="Acesse sua conta" onSubmit={handleLogin}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <DefaultInput 
            type="email" 
            placeholder="E-mail" 
            icon={Mail} 
            required 
          />
          <DefaultInput 
            type="password" 
            placeholder="Senha" 
            icon={Lock} 
            required 
          />
        </div>
        
        <DefaultButton type="submit">
          Entrar
        </DefaultButton>

        <p style={{ 
          color: 'var(--text-muted)', 
          fontSize: '0.875rem', 
          textAlign: 'center',
          marginTop: '0.5rem' 
        }}>
          Esqueceu sua senha?
        </p>
      </MainForm>
    </Container>
  );
}

export default App;