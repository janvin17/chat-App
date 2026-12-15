import {useChatStore}  from "../store/userChatStore.js"
//  import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";

import Sidebar from "../components/sidebar.jsx";
import NoChatSelected from "../components/noChatSelected.jsx";
import ChatContainer from "../components/chat.container.jsx";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="h-screen bg-base-200">
      <div className="flex items-center justify-center pt-20 px-4">
        <div className="bg-base-100 rounded-lg shadow-cl w-full max-w-6xl h-[calc(100vh-8rem)]">
          <div className="flex h-full rounded-lg overflow-hidden">
            <Sidebar />

            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;