import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SkillCard from "../components/SkillCard";
import ModalAdicionarSkill from "../components/ModalAdicionarSkill";

function Home() {
  const [skills, setSkills] = useState([]);
  const [skillsDisponiveis, setSkillsDisponiveis] = useState([]);
  const [skillSelecionada, setSkillSelecionada] = useState("");
  const [level, setLevel] = useState("INICIANTE");
  const [erro, setErro] = useState("");
  const [modalAberta, setModalAberta] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const carregarDados = async () => {
      const token = localStorage.getItem("token");

      try {
        const [responseSkills, responseDisponiveis] =
          await Promise.all([
            fetch(
              "http://localhost:8080/usuarios/me/skills",
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),

            fetch(
              "http://localhost:8080/skills",
              {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),
          ]);

        if (!responseSkills.ok) {
          throw new Error(
            "Não foi possível carregar as suas skills"
          );
        }

        if (!responseDisponiveis.ok) {
          throw new Error(
            "Não foi possível carregar as skills disponíveis"
          );
        }

        const minhasSkills =
          await responseSkills.json();

        const skillsDisponiveisData =
          await responseDisponiveis.json();

        setSkills(minhasSkills);
        setSkillsDisponiveis(
          skillsDisponiveisData
        );

      } catch (error) {
        setErro(error.message);
      }
    };

    carregarDados();
  }, []);

  const carregarSkills = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        "http://localhost:8080/usuarios/me/skills",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          "Não foi possível carregar as suas skills"
        );
      }

      const data = await response.json();

      setSkills(data);

    } catch (error) {
      setErro(error.message);
    }
  };

  const adicionarSkill = async (event) => {
    event.preventDefault();

    if (!skillSelecionada) {
      setErro("Selecione uma skill");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:8080/usuarios/me/skills/${skillSelecionada}?level=${level}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          "Não foi possível adicionar a skill"
        );
      }

      setSkillSelecionada("");
      setLevel("INICIANTE");
      setErro("");

      setModalAberta(false);

      await carregarSkills();

    } catch (error) {
      setErro(error.message);
    }
  };

  const atualizarLevel = async (
    usuarioSkillId,
    novoLevel
  ) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:8080/usuarios/skills/${usuarioSkillId}?level=${novoLevel}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          "Não foi possível atualizar o nível"
        );
      }

      setErro("");

      await carregarSkills();

    } catch (error) {
      setErro(error.message);
    }
  };

  const excluirSkill = async (usuarioSkillId) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:8080/usuarios/skills/${usuarioSkillId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          "Não foi possível excluir a skill"
        );
      }

      setErro("");

      await carregarSkills();

    } catch (error) {
      setErro(error.message);
    }
  };

  const abrirModal = () => {
    setErro("");
    setSkillSelecionada("");
    setLevel("INICIANTE");
    setModalAberta(true);
  };

  const fecharModal = () => {
    setSkillSelecionada("");
    setLevel("INICIANTE");
    setModalAberta(false);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="home-container">

      <header className="home-header">
        <h1>Minhas Skills</h1>

        <button
          className="logout-button"
          onClick={logout}
        >
          Sair
        </button>
      </header>

      {erro && (
        <p className="error-message">
          {erro}
        </p>
      )}

      <section className="skills-section">

        <div className="skills-list">

          {skills.map((usuarioSkill) => (
            <SkillCard
              key={usuarioSkill.id}
              usuarioSkill={usuarioSkill}
              atualizarLevel={atualizarLevel}
              excluirSkill={excluirSkill}
            />
          ))}

        </div>

      </section>

      <section className="add-section">

        <h2>Adicionar Skill</h2>

        <button
          className="add-button"
          type="button"
          onClick={abrirModal}
        >
          Adicionar Skill
        </button>

      </section>

      <ModalAdicionarSkill
        aberto={modalAberta}
        fecharModal={fecharModal}
        salvarSkill={adicionarSkill}
        skillsDisponiveis={skillsDisponiveis}
        skillSelecionada={skillSelecionada}
        setSkillSelecionada={setSkillSelecionada}
        level={level}
        setLevel={setLevel}
      />

    </div>
  );
}

export default Home;