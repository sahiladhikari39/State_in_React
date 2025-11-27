import React from "react";

function doAction(){
  document.getElementById("item1").style.textDecoration = "line-through";
}

function actionUndo(){
  document.getElementById("item1").style.textDecoration = null;
}

function App() {
  var isDone = false;
  var strikeThrough = {textDecoration: "line-through"}

  return (
  <div>
    <p id="item1">Milk</p>
    <button onClick={doAction}>Completed</button>
    <button onClick={actionUndo}>undo</button>
  </div>
  );
}

export default App;
