import { useState, useEffect } from 'react';
import './App.css';

// Note: please, do not change the next things:
// - name of App prop,
// - placeholder and aria-label values
// - text on the button

function App({ ws }) {
  const [nickname, setNickname] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    if (typeof ws.addEventListener === 'function') {
      ws.addEventListener('message', handleMessage);
      return () => {
        if (typeof ws.removeEventListener === 'function') {
          ws.removeEventListener('message', handleMessage);
        }
      };
    } else {
      ws.onmessage = handleMessage;
      return () => {
        ws.onmessage = null;
      };
    }
  }, [ws]);

  const handleSend = () => {
    if (!ws || !nickname.trim() || !message.trim()) return;

    ws.send(`${nickname}: ${message}`);
    setMessage('');
  };

  return (
    <div className="App">
      <h1>Web Sockets</h1>
      <div>
        <textarea
          rows="30"
          cols="60"
          readOnly
          aria-label="chat"
          value={messages.join('\n')}
        />
      </div>
      <input
        placeholder="Your nickname"
        size="11"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />
      <input
        placeholder="Type your message"
        size="40"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default App;
