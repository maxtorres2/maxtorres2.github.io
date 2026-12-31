import "./app.css";
import LinkButtonRow from "../components/link-button-row";
import Typewriter from "typewriter-effect";

export function App() {
  return (
    <div className="app">
      <div className="app__card">
        <h1 className="app__name">Max Torres</h1>
        <div className="app__typewriter" aria-label="Software Engineer">
          <Typewriter
            options={{
              cursor: "_",
              delay: 37,
            }}
            onInit={(typewriter) => {
              typewriter.typeString("Software Engineer").start();
            }}
          />
        </div>
        <hr className="app__divider" aria-hidden="true" />
        <LinkButtonRow />
      </div>
    </div>
  );
}
