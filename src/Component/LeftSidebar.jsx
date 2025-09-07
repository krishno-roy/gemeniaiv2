// src/components/LeftSidebar.jsx
import React from "react";

const LeftSidebar = ({ chats, currentChat, onNewChat, onSelectChat }) => {
  return (
    <div className="hidden md:flex flex-col w-64 bg-zinc-800 text-white p-4 border-r border-zinc-700 fixed h-screen">
      <h2 className="text-lg font-bold mb-6">Gemini Chat</h2>

      <button
        className="text-sm px-3 py-2 rounded-md bg-zinc-600 hover:bg-zinc-700 text-white mb-4"
        onClick={onNewChat}
      >
        + New Chat
      </button>

      <nav className="flex flex-col gap-2 text-left overflow-y-auto">
        {chats.length === 0 ? (
          <p className="text-gray-400 text-sm">No chats yet...</p>
        ) : (
          chats.map((chat, i) => (
            <button
              key={i}
              className={`text-sm px-3 py-2 rounded-md text-left truncate ${
                currentChat === i
                  ? "bg-zinc-700 text-white"
                  : "hover:bg-zinc-700 text-gray-300"
              }`}
              onClick={() => onSelectChat(i)}
            >
              {chat.title || `Chat ${i + 1}`}
            </button>
          ))
        )}
      </nav>
    </div>
  );
};

export default LeftSidebar;
