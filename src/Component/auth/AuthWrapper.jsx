import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import AuthWrapper from "./components/auth/AuthWrapper";
import LeftSidebar from "./Component/LeftSidebar";
import ReactMarkdown from "react-markdown";
import { API_KEY, URL } from "./Constants";

const App = () => {
  const [user, setUser] = useState(null);
  const [chats, setChats] = useState([{ title: "New Chat", messages: [] }]);
  const [currentChat, setCurrentChat] = useState(0);
  const [question, setQuestion] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const handleLogout = () => signOut(auth);

  // ✅ If not logged in, show login/register
  if (!user) {
    return <AuthWrapper onAuth={setUser} />;
  }

  // ✅ If logged in, show chat UI
  return (
    <div className="flex h-screen">
      <LeftSidebar
        chats={chats}
        currentChat={currentChat}
        onNewChat={() =>
          setChats([...chats, { title: "New Chat", messages: [] }])
        }
        onSelectChat={setCurrentChat}
        onDeleteChat={(index) => {
          const newChats = chats.filter((_, i) => i !== index);
          setChats(
            newChats.length ? newChats : [{ title: "New Chat", messages: [] }]
          );
          setCurrentChat(Math.max(0, index - 1));
        }}
      />

      <div className="flex-1 flex flex-col bg-zinc-900 ml-0 md:ml-64">
        <div className="p-4 flex justify-between items-center border-b border-zinc-700">
          <h2 className="text-white font-bold">Hello, {user.email}</h2>
          <button
            onClick={handleLogout}
            className="px-3 py-1 bg-red-500 hover:bg-red-600 rounded"
          >
            Logout
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 text-gray-200 space-y-4 mb-28">
          {chats[currentChat].messages.length === 0 ? (
            <p className="text-gray-500">Gemini AI will answer here...</p>
          ) : (
            chats[currentChat].messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl max-w-lg ${
                  msg.role === "user"
                    ? "bg-zinc-700 ml-auto"
                    : "bg-zinc-700 mr-auto"
                }`}
              >
                <span className="font-bold block mb-1">
                  {msg.role === "user" ? "You" : "Gemini"}:
                </span>
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <div className="fixed bottom-0 left-0 md:left-64 right-0 p-4 bg-zinc-900">
          <div className="bg-zinc-800 w-full max-w-2xl mx-auto px-4 py-3 rounded-2xl border border-zinc-600 flex items-center gap-2">
            <input
              type="text"
              className="w-full p-3 rounded-xl bg-transparent outline-none text-gray-200"
              placeholder="Ask Gemini anything..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && console.log("Ask API")}
            />
            <button className="px-4 py-2 bg-zinc-600 hover:bg-zinc-700 rounded-xl font-medium">
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
