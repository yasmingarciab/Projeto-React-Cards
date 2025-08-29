// 1. Importamos o CSS para estilização e nosso novo componente.
import './App.css'; // Supondo que os estilos do card estejam aqui.
import ProfileCard from './components/ProfileCard';

function App() {
  // 2. Nossos dados continuam sendo um simples array de objetos.
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://avatars.githubusercontent.com/u/84362966?v=4',
        name: 'Yasmin Garcia',
        title: 'Suporte de T.I',
        github: 'https://github.com/yasmingarciab'},
    {
        id: 2,
        imageUrl: 'https://avatars.githubusercontent.com/u/186201559?v=4',
        name: 'Jorge Leon Rodrigues ',
        title: 'Designer',
        github: 'https://github.com/LeonMartim'
    },
    {
        id: 3,
        imageUrl: 'https://avatars.githubusercontent.com/u/83673366?v=4',
        name: 'Sávio Ramon',
        title: 'Programador Back-end',
        github: 'https://github.com/ramonnezzz'
    },
    {
        id: 4,
        imageUrl: 'https://avatars.githubusercontent.com/u/76878694?v=4',
        name: 'Marianne Dutra',
        title: 'Top 3 professoras fodas',
        github: 'https://github.com/mariannedutra'
    }
];

  // 3. A mágica do React: usamos .map() para transformar dados em componentes.
  return (
    <div className="App">
      <h1>Exemplo com React</h1>
      <div className="profiles-container">
        {profilesData.map(profile => (
          <ProfileCard
            key={profile.id} // Chave especial para o React otimizar a lista
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            github={profile.github}
          />
        ))}
      </div>
    </div>
  );
}

export default App;