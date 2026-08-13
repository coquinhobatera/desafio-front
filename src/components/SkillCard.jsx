const imagensSkills = {
  Java: "/images/java.svg",
  React: "/images/react.svg",
  "Spring Boot": "/images/spring.svg",
  PostgreSQL: "/images/postgresql.svg",
  Docker: "/images/docker.svg",
};

function SkillCard({
  usuarioSkill,
  atualizarLevel,
  excluirSkill,
}) {
  const imagem =
    imagensSkills[usuarioSkill.skill.nome];

  return (
    <div className="skill-card">

      <div className="skill-image">
        {imagem ? (
          <img
            src={imagem}
            alt={usuarioSkill.skill.nome}
          />
        ) : (
          <div className="no-image">
            Sem imagem
          </div>
        )}
      </div>

      <div className="skill-info">

        <h3>{usuarioSkill.skill.nome}</h3>

        <p>
          {usuarioSkill.skill.descricao}
        </p>

        <div className="skill-level">

          <label>Nível:</label>

          <select
            value={usuarioSkill.level}
            onChange={(event) =>
              atualizarLevel(
                usuarioSkill.id,
                event.target.value
              )
            }
          >
            <option value="INICIANTE">
              INICIANTE
            </option>

            <option value="INTERMEDIARIO">
              INTERMEDIARIO
            </option>

            <option value="AVANCADO">
              AVANCADO
            </option>
          </select>

        </div>

        <button
          type="button"
          className="delete-button"
          onClick={() =>
            excluirSkill(usuarioSkill.id)
          }
        >
          Excluir
        </button>

      </div>

    </div>
  );
}

export default SkillCard;