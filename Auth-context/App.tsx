import React from "react";
import Todo from "./AuthContextProvider";
const App: React.FC = () => {
  return (
    <>
      
  
    
      { <div>
      <AuthContextProvider>
        <Login/>
      </AuthContextProvider>
    </div> }
     
    
    </>
  );
};

export default App;
