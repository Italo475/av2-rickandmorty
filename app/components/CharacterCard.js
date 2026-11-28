export default function CharacterCard({ personagem }) {
  return (
    <div>
      <img src={personagem.image} alt={personagem.name} width={150} />
      <h2>{personagem.name}</h2>
      <p>{personagem.species} · {personagem.status}</p>
    </div>
  );
}