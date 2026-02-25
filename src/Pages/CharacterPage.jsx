import Header from "../components/Header/Header";
import HistoryPanel from "../components/HistoryPanel/HistoryPanel";
import Character from "../components/Character/Character";

export default function CharacterPage() {
	return (
		<>
			<Header />
			<main style={{ padding: 20 }}>
				<h1>Character</h1>
				<Character />
			</main>
		</>
	);
}
