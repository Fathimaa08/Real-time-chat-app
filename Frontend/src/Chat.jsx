import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat({ username, room }) {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  
  useEffect(() => {
    socket.emit("join_room", room);
  }, [room]);

  
  const sendMessage = () => {

  if (message !== "") {

    const messageData = {
      room: room,
      author: username,
      message: message,
      time: new Date().toLocaleTimeString()
    };

    socket.emit("send_message", messageData);

    setMessage("");
  }

};
  
  useEffect(() => {

    const messageListener = (data) => {
      setChat((prev) => [...prev, data]);
    };

    socket.on("receive_message", messageListener);

    return () => {
      socket.off("receive_message", messageListener);
    };

  }, []);

  return (

    <div className="chat-container">

      <h2>Room: {room}</h2>

      <div className="chat-box">

        {chat.map((msg, index) => (

          <div
            key={index}
            className={msg.author === username ? "my-message" : "other-message"}
          >

            <div className="meta">
              <b>{msg.author}</b> {msg.time}
            </div>

            <div className="text">
              {msg.message}
            </div>

          </div>

        ))}

      </div>

      <div className="input-area">

        <input
          value={message}
          placeholder="Type message..."
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
}

export default Chat;