import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Put names to faces</h1>
      <p>Help for working out who is in an unlabelled family photo.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Ask relatives; they usually know.</small></p>
    </main>
  );
}
