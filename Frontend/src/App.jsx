import { useState } from "react";
import Join from "./join";
import Chat from "./Chat";
import "./App.css";
function App() {

  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [join, setJoin] = useState(false);

  return (
    <div>
      {!join ? (
        <Join
          setUsername={setUsername}
          setRoom={setRoom}
          setJoin={setJoin}
        />
      ) : (
        <Chat username={username} room={room}/>
      )}
    </div>
  );
}

export default App;