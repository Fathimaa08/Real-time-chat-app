import { useState } from "react";

function Join({ setUsername, setRoom, setJoin }) {

  const [name, setName] = useState("");
  const [roomId, setRoomId] = useState("");

  const joinChat = () => {
    if (name !== "" && roomId !== "") {
      setUsername(name);
      setRoom(roomId);
      setJoin(true);
    }
  };

  return (
    <div className="join-page">
        <div className="join-box">

      <h2>Join Chat Room</h2>

      <input
        placeholder="Enter Name"
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Room ID"
        onChange={(e)=>setRoomId(e.target.value)}
      />

      <button onClick={joinChat}>Join Chat</button>

    </div>
    </div>
  );
}

export default Join;