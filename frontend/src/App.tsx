import { use, useEffect, useRef, useState } from "react"

function App(){

  const [socket,setSocket]=useState<WebSocket | null>(null)

  const [roomId,setRoomId]=useState("")

  const [joined,setJoined]=useState(false)

  const [message,setMessage]=useState("")

  const [messages,setMessages]=useState<string[]>([])

  const socketRef=useRef<WebSocket | null>(null)

  useEffect(()=>{
    const ws=new WebSocket("ws://localhost:8080")

    ws.onmessage=(event)=>{
      setMessages((prev)=>[...prev,event.data])


    }
    socketRef.current = ws;
    setSocket(ws);
    return () => {
      ws.close();
    };

  },[])

  const joinRoom=()=>{
    if(!socket || !roomId)
      return

    socket.send(
      JSON.stringify({
        type: "join",
        payload: {
          roomId: roomId,
        },
      })
    );

    setJoined(true);
  }
  const sendMessage = () => {
    if (!socket || !message) return;

    socket.send(
      JSON.stringify({
        type: "chat",
        payload: {
          message: message,
        },
      })
    );
    setMessage("");
  };
    return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-gray-100">
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-xl p-5 border border-gray-700">

        {!joined ? (
          <>
            <h1 className="text-2xl font-semibold text-center mb-6">
               Join Chat Room
            </h1>

            <input
              type="text"
              placeholder="Enter Room ID"
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
            />

            <button
              onClick={joinRoom}
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded font-medium"
            >
              Join Room
            </button>
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold mb-3 text-center">
              Room ID: {roomId}
            </h2>

            <div className="h-64 bg-gray-900 border border-gray-700 rounded p-3 mb-3 overflow-y-auto space-y-2">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className="bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
                >
                  {msg}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 p-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button
                onClick={sendMessage}
                className="bg-green-600 hover:bg-green-700 transition px-4 rounded text-white font-medium"
              >
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export default App;
