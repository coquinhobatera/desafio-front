function ModalAdicionarSkill({
  aberto,
  fecharModal,
  salvarSkill,
  skillsDisponiveis,
  skillSelecionada,
  setSkillSelecionada,
  level,
  setLevel,
}) {
  if (!aberto) {
    return null;
  }

  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">
          <h2>Adicionar Skill</h2>

          <button
            className="modal-close"
            onClick={fecharModal}
            type="button"
          >
            ×
          </button>
        </div>

        <form onSubmit={salvarSkill}>

          <div className="form-group">
            <label>Skill</label>

            <select
              value={skillSelecionada}
              onChange={(event) =>
                setSkillSelecionada(event.target.value)
              }
            >
              <option value="">
                Selecione uma skill
              </option>

              {skillsDisponiveis.map((skill) => (
                <option
                  key={skill.id}
                  value={skill.id}
                >
                  {skill.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Nível</label>

            <select
              value={level}
              onChange={(event) =>
                setLevel(event.target.value)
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

          <div className="modal-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={fecharModal}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="save-button"
            >
              Salvar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ModalAdicionarSkill;