import CharacterSelectIsland from "./CharacterSelectIsland";

export default function CharacterScreenIsland() {
  return (
    <CharacterSelectIsland
      onConfirm={() => {
        window.location.assign("/predicciones");
      }}
    />
  );
}
