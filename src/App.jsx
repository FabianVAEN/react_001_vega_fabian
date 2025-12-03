import './App.css';
import Card from './components/Card';
import Counter from './components/Counter';


function App() {

const posts = [
  { id: 1, 
    title: "Inamhi prevé madrugadas heladas", 
    subTitle: "Se esperan temperaturas heladas en las mañana en Quito", 
    color: '#d9ed92' },
  { id: 2, 
    title: "Barcelona finalizó su encuentro 3-1 contra el Atletico", 
    subTitle: "El equipo se muestra bien con el resultado, pese a las lesiones que surgieron del partido",
    color: "#99d98c" },
  { id: 3, 
    title: "Finaliza la temporada de Los Simpson en Fortnite", 
    subTitle: "La temporada de los Simpson se despide del juego con el evento del sábado 29 de noviembre", 
    color: "#52b69a" }
];

  return (
    <>
      <h1>Noticias del día</h1>
      <Counter />
      {posts.map((post) => (
        <Card
          key={post.id}
          title={post.title}
          subTitle={post.subTitle}
          color={post.color}
        />
      ))}
    </>
  );
}

export default App