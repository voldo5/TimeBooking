import { useNavigate } from "react-router-dom";

function AuthPage({ isLogged, setIsLogged }) {
  const navigate = useNavigate();

  function SubmitAuth() {
    setIsLogged(true);
    navigate("/");
  }

  return (
    <div>
      <h1> {String(isLogged)}</h1>
      <button onClick={SubmitAuth}>Submit</button>
    </div>
  );
}

export default AuthPage;
