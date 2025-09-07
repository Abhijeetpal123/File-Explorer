import "./styles.css";
import { useState } from "react";
import explorer from "./data/folderdata";
import Folder from "./components/folder";
import useTraverseTree from "./hooks/use-traverse";
export default function App() {
  const [explorerData, setExplorerData] = useState(explorer);
  const { insertNode } = useTraverseTree();
  const handleInsertNode = (folderId, item, isFolder) => {
    const finalTree = insertNode(explorerData, folderId, item, isFolder);
    setExplorerData(finalTree);
  };
  console.log(explorerData);

  return (
    <div className="App">
      <Folder handleInsertNode={handleInsertNode} explorer={explorerData} />
    </div>
  );
}
