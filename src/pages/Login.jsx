import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const ultimoLogin =
  localStorage.getItem("ultimoLogin") || "";

const senhaSalva = ultimoLogin
  ? localStorage.getItem(
      `senha_${ultimoLogin}`
    ) || ""
  : "";

const [login, setLogin] =
  useState(ultimoLogin);

const [senha, setSenha] =
  useState(senhaSalva);

const [mostrarSenha, setMostrarSenha] =
  useState(false);

const [gravarSenha, setGravarSenha] =
  useState(Boolean(senhaSalva));
  const [erro, setErro] = useState("");

  const navigate = useNavigate();



  const handleLogin = async (event) => {
    event.preventDefault();

    setErro("");

    if (!login.trim() || !senha) {
      setErro("Preencha o login e a senha.");
      return;
    }

    const loginAtual = login.trim();
    const chaveSenha = `senha_${loginAtual}`;

    try {
      const response = await fetch(
        "http://localhost:8080/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            login: loginAtual,
            senha: senha,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Login ou senha inválidos"
        );
      }

      const token = await response.text();

      localStorage.setItem(
        "token",
        token
      );

    
      localStorage.setItem(
        "ultimoLogin",
        loginAtual
      );

    
      if (gravarSenha) {
        localStorage.setItem(
          chaveSenha,
          senha
        );
      } else {
        localStorage.removeItem(
          chaveSenha
        );
      }

      navigate("/home");

    } catch (error) {
      console.log(
        "ERRO LOGIN:",
        error
      );

      setErro(
        error.message ||
        "Login ou senha inválidos."
      );
    }
  };

  const alterarLogin = (valor) => {
    setLogin(valor);

    const loginAtual = valor.trim();

    if (!loginAtual) {
      setSenha("");
      setGravarSenha(false);
      return;
    }

    const senhaSalva =
      localStorage.getItem(
        `senha_${loginAtual}`
      );

    if (senhaSalva) {
      setSenha(senhaSalva);
      setGravarSenha(true);
    } else {
      setSenha("");
      setGravarSenha(false);
    }
  };

  const alterarGravarSenha = (valor) => {
    setGravarSenha(valor);

    if (!valor) {
      const loginAtual = login.trim();

      if (loginAtual) {
        localStorage.removeItem(
          `senha_${loginAtual}`
        );
      }

      setSenha("");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-header">

          <h1>Bem-vindo</h1>

          <p>
            Entre na sua conta para acessar
            suas skills.
          </p>

        </div>

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          <div className="form-group">

            <label htmlFor="login">
              Login
            </label>

            <input
              id="login"
              type="text"
              placeholder="Digite seu login"
              value={login}
              onChange={(event) =>
                alterarLogin(
                  event.target.value
                )
              }
            />

          </div>

          <div className="form-group">

            <label htmlFor="senha">
              Senha
            </label>

            <div className="password-container">

              <input
                id="senha"
                type={
                  mostrarSenha
                    ? "text"
                    : "password"
                }
                placeholder="Digite sua senha"
                value={senha}
                onChange={(event) =>
                  setSenha(
                    event.target.value
                  )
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

          <div className="remember-password">

            <label>

              <input
                type="checkbox"
                checked={gravarSenha}
                onChange={(event) =>
                  alterarGravarSenha(
                    event.target.checked
                  )
                }
              />

              <span>
                Gravar Senha
              </span>

            </label>

          </div>

          {erro && (
            <p className="login-error">
              {erro}
            </p>
          )}

          <button
            className="login-button"
            type="submit"
          >
            Entrar
          </button>

        </form>

        <div className="register-area">

          <p>
            Ainda não possui uma conta?
          </p>

          <button
            className="register-button"
            type="button"
            onClick={() =>
              navigate("/cadastro")
            }
          >
            Cadastrar-se
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;