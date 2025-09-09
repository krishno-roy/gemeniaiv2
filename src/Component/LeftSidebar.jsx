import React, { useState } from "react";
import SearchBar from "./Sidebar/SearchBar";
import ThemeToggle from "./Sidebar/ThemeToggle";
import { TiDeleteOutline } from "react-icons/ti";

const LeftSidebar = ({
  chats,
  currentChat,
  onNewChat,
  onSelectChat,
  onDeleteChat,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // keep original index so delete/select work correctly even when filtered
  const chatsWithIndex = chats.map((chat, idx) => ({ ...chat, idx }));
  const filtered = chatsWithIndex.filter((c) =>
    (c.title || `Chat ${c.idx + 1}`)
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="hidden md:flex flex-col w-64 bg-zinc-800 text-white p-4 border-r border-zinc-700 fixed h-screen">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Gemini Chat</h2>
        <ThemeToggle />
      </div>

      <button
        className="text-sm px-3 py-2 rounded-md bg-zinc-600 hover:bg-zinc-700 text-white mb-4"
        onClick={onNewChat}
      >
        + New Chat
      </button>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <nav className="flex flex-col gap-2 text-left overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="text-gray-400 text-sm">No chats yet...</p>
        ) : (
          filtered.map((chat) => (
            <div
              key={chat.idx}
              onClick={() => onSelectChat(chat.idx)}
              className={`flex items-center justify-between text-sm px-3 py-2 rounded-md truncate cursor-pointer ${
                currentChat === chat.idx
                  ? "bg-zinc-700 text-white"
                  : "hover:bg-zinc-700 text-gray-300"
              }`}
            >
              <span className="truncate">
                {chat.title || `Chat ${chat.idx + 1}`}
              </span>

              {/* delete button - stopPropagation so clicking delete doesn't select the chat */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.idx);
                }}
                className="ml-2 px-2 py-1 rounded text-red-300 hover:text-red-500"
                aria-label={`Delete chat ${chat.idx + 1}`}
              >
                <TiDeleteOutline />
              </button>
            </div>
          ))
        )}
      </nav>
    </div>
  );
};

export default LeftSidebar;
