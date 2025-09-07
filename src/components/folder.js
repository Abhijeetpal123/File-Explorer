import { useState } from "react";
import explorer from "../data/folderdata";

const Folder = ({ handleInsertNode, explorer }) => {
  const [expand, setExpand] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: null,
  });

  const handleNewFolder = (e, isFolder) => {
    e.stopPropagation();
    setExpand(true);
    setShowInput({
      visible: true,
      isFolder,
    });
  };
  const addFolder = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      handleInsertNode(explorer.id, e.target.value, showInput.isFolder);
      setShowInput({ ...showInput, visible: false });
    }
  };
  console.log(explorer);
  if (explorer.isFolder) {
    return (
      <div style={{ marginTop: 10 }}>
        <div className="folder" onClick={() => setExpand(!expand)}>
          <span>📂{explorer.name}</span>
          <div>
            <button onClick={(e) => handleNewFolder(e, true)}>
              {" "}
              New Folder
            </button>
            <button onClick={(e) => handleNewFolder(e, false)}>
              New File{" "}
            </button>
          </div>
        </div>

        <div style={{ display: expand ? "block" : "none", paddingLeft: 25 }}>
          {showInput.visible && (
            <div className="input-container">
              <span> {showInput.isFolder ? "📂" : "📄"}</span>
              <input
                type="text"
                onKeyDown={addFolder}
                onBlur={() => setShowInput({ ...showInput, visible: false })}
                className="inputContainer__input"
                autoFocus
              />
            </div>
          )}

          {explorer.items.map((exp) => {
            return (
              <Folder
                handleInsertNode={handleInsertNode}
                explorer={exp}
                key={exp.id}
              />
            );
          })}
        </div>
      </div>
    );
  } else {
    return <span className="file">📄{explorer.name}</span>;
  }
};

export default Folder;
