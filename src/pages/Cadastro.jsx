import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cadastro() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  const cadastrar = async (event) => {
    event.preventDefault();

    setErro("");
    setMensagem("");

    if (!login || !senha || !confirmarSenha) {
      setErro("Preencha todos os campos.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não são iguais.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:8080/usuarios",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            login: login,
            senha: senha,
          }),
        }
      );

      const texto = await response.text();

      console.log("Status:", response.status);
      console.log("Resposta:", texto);

      if (!response.ok) {
        let mensagemErro =
          "Não foi possível realizar o cadastro.";

        if (texto) {
          try {
            const data = JSON.parse(texto);

            if (data.message) {
              mensagemErro = data.message;
            }
          } catch {
            mensagemErro = texto;
          }
        }

        throw new Error(mensagemErro);
      }

      setMensagem(
        "Cadastro realizado com sucesso!"
      );

      setLogin("");
      setSenha("");
      setConfirmarSenha("");

      setMostrarSenha(false);
      setMostrarConfirmacao(false);

    } catch (error) {
      setErro(error.message);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-header">

          <h1>Criar conta</h1>

          <p>
            Cadastre-se para começar a
            gerenciar suas skills.
          </p>

        </div>

        <form
          className="login-form"
          onSubmit={cadastrar}
        >

          <div className="form-group">

            <label htmlFor="cadastro-login">
              Login
            </label>

            <input
              id="cadastro-login"
              type="text"
              placeholder="Digite seu login"
              value={login}
              onChange={(event) =>
                setLogin(event.target.value)
              }
            />

          </div>

          <div className="form-group">

            <label htmlFor="cadastro-senha">
              Senha
            </label>

            <div className="password-container">

              <input
                id="cadastro-senha"
                type={
                  mostrarSenha
                    ? "text"
                    : "password"
                }
                placeholder="Digite sua senha"
                value={senha}
                onChange={(event) =>
                  setSenha(event.target.value)
                }
              />

              <button
                type="button"
                className="password-button"
                onClick={() =>
                  setMostrarSenha(
                    !mostrarSenha
                  )
                }
              >
                {mostrarSenha
                  ? "Ocultar"
                  : "Mostrar"}
              </button>

            </div>

          </div>

          <div className="form-group">

            <label htmlFor="confirmar-senha">
              Confirmar senha
            </label>

            <div className="password-container">

              <input
                id="confirmar-senha"
                type={
                  mostrarConfirmacao
                    ? "text"
                    : "password"
                }
                placeholder="Digite a senha novamente"
                value={confirmarSenha}
                onChange={(event) =>
                  setConfirmarSenha(
                    event.target.value
                  )
                }
              />

              <button
                type="button"
                className="password-button"
                onClick={() =>
                  setMostrarConfirmacao(
                    !mostrarConfirmacao
                  )
                }
              >
                {mostrarConfirmacao
                  ? "Ocultar"
                  : "Mostrar"}
              </button>

            </div>

          </div>

          {erro && (
            <p className="login-error">
              {erro}
            </p>
          )}

          {mensagem && (
            <p className="success-message">
              {mensagem}
            </p>
          )}

          <button
            className="login-button"
            type="submit"
          >
            Cadastrar
          </button>

        </form>

        <div className="register-area">

          <p>
            Já possui uma conta?
          </p>

          <button
            className="register-button"
            type="button"
            onClick={() =>
              navigate("/login")
            }
          >
            Voltar para Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Cadastro;