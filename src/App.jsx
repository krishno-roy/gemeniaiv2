import React, { useState } from "react";
import { API_KEY, URL } from "./Constants";
import ReactMarkdown from "react-markdown";
import LeftSidebar from "./Component/LeftSidebar"; // keep same path as before

const App = () => {
  const [chats, setChats] = useState([{ title: "New Chat", messages: [] }]);
  const [currentChat, setCurrentChat] = useState(0);
  const [question, setQuestion] = useState("");

  const askQuestion = async () => {
    if (!question.trim()) return;

    const newMessages = [
      ...chats[currentChat].messages,
      { role: "user", text: question },
      { role: "assistant", text: "Thinking..." },
    ];

    // Update chat messages
    const updatedChats = [...chats];
    updatedChats[currentChat] = {
      ...updatedChats[currentChat],
      messages: newMessages,
      title:
        updatedChats[currentChat].messages.length === 0
          ? question.slice(0, 20) + "..."
          : updatedChats[currentChat].title,
    };
    setChats(updatedChats);
    setQuestion("");

    try {
      const res = await fetch(`${URL}?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: question }] }],
        }),
      });

      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response from Gemini";

      const newUpdatedChats = [...updatedChats];
      newUpdatedChats[currentChat].messages[
        newUpdatedChats[currentChat].messages.length - 1
      ] = { role: "assistant", text: reply };

      setChats(newUpdatedChats);
    } catch (err) {
      console.error("Gemini API Error:", err);
    }
  };

  const handleNewChat = () => {
    setChats([...chats, { title: "New Chat", messages: [] }]);
    setCurrentChat(chats.length);
  };

  // NEW: delete chat handler
  const handleDeleteChat = (index) => {
    // remove one chat by index
    const newChats = chats.filter((_, i) => i !== index);
    // ensure at least one chat remains
    if (newChats.length === 0) {
      setChats([{ title: "New Chat", messages: [] }]);
      setCurrentChat(0);
      return;
    }
    setChats(newChats);

    // adjust currentChat index
    if (currentChat === index) {
      // if deleted current, set to previous if exists else zero
      const newIndex = Math.max(0, index - 1);
      setCurrentChat(newIndex);
    } else if (currentChat > index) {
      // shift currentChat left by one if it was after deleted item
      setCurrentChat((c) => c - 1);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <LeftSidebar
        chats={chats}
        currentChat={currentChat}
        onNewChat={handleNewChat}
        onSelectChat={setCurrentChat}
        onDeleteChat={handleDeleteChat} // pass delete handler
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-zinc-900 ml-0 md:ml-64">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 text-left text-gray-200 space-y-4 mb-28">
          {chats[currentChat].messages.length === 0 ? (
            <p className="text-gray-500">Gemini AI will answer here...</p>
          ) : (
            chats[currentChat].messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl max-w-lg ${
                  msg.role === "user"
                    ? "bg-zinc-700 text-white ml-auto"
                    : "bg-zinc-700 text-gray-200 mr-auto"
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

        {/* Fixed Input */}
        <div className="fixed bottom-0 left-0 md:left-64 right-0 p-4 bg-zinc-900">
          <div className="bg-zinc-800 w-full max-w-2xl mx-auto px-4 py-3 text-white rounded-2xl border border-zinc-600 flex items-center gap-2 shadow-lg">
            <input
              type="text"
              className="w-full p-3 rounded-xl text-gray-200 outline-none bg-transparent placeholder-gray-400"
              placeholder="Ask Gemini anything..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askQuestion()}
            />
            <button
              onClick={askQuestion}
              className="px-4 py-2 bg-zinc-600 hover:bg-zinc-700 rounded-xl font-medium"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
