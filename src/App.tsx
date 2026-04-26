import "./App.css";
import Sidebar from "./components/Sidebar";
import Toolbar from "./components/Toolbar";
import TabBar from "./components/TabBar";
import MessageList from "./components/MessageList";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Toolbar />
        <TabBar />
        <MessageList />
      </div>
    </div>
  );
}

export default App;
