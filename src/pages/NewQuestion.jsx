import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../contexts/useAuth";
import interesses from "../assets/interesses";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

function NewQuestion() {
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [titulo, setTitulo] = useState("");
  const [duvida, setDuvida] = useState("");
  // const [interesse, setInteresse] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${backendUrl}/duvidas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          titulo,
          descricao: duvida,
          // interesse,
          alunoId: user.id,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao criar dúvida");
      }

      navigate("/question-board");
    } catch (err) {
      setError("Erro ao criar dúvida. Tente novamente.");
      console.error("Erro ao criar dúvida:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="bg-[#f2f2f2] rounded-xl my-10 shadow-lg">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 p-8"
        >
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative animate-pulse">
              {error}
            </div>
          )}

          <label
            htmlFor="titulo"
            className="font-semibold text-gray-700"
          >
            Título:
          </label>

          <input
            id="titulo"
            className="
              bg-white
              p-3
              rounded-xl
              border
              border-gray-300
              outline-none
              transition-all
              duration-300
              focus:ring-4
              focus:ring-blue-200
              focus:border-blue-500
              hover:shadow-md
            "
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          {/* 
          <label htmlFor="interesse">Tema:</label>

          <select
            id="interesse"
            name="interesses"
            className="py-1 bg-tertiary rounded-2xl h-10 p-4 border-1"
            onChange={(e) => setInteresse(e.target.value)}
            value={interesse}
            required
          >
            <option value="">Selecione um tema</option>

            {interesses.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
          */}

          <label
            htmlFor="duvida"
            className="font-semibold text-gray-700"
          >
            Dúvida
          </label>

          <textarea
            id="duvida"
            rows="8"
            maxLength="1000"
            placeholder="Digite sua dúvida (máximo 1000 caracteres)"
            className="
              py-3
              w-full
              bg-white
              rounded-xl
              h-80
              p-4
              border
              border-gray-300
              outline-none
              resize-none
              transition-all
              duration-300
              focus:ring-4
              focus:ring-blue-200
              focus:border-blue-500
              hover:shadow-md
            "
            value={duvida}
            onChange={(e) => setDuvida(e.target.value)}
            required
          />
        </form>
      </div>

      <div className="my-5 flex flex-wrap gap-4">
        <button
          onClick={() => navigate("/question-board")}
          className="
            py-2.5
            px-10
            bg-[#db4545]
            text-white
            rounded-2xl
            font-poppins
            font-bold
            min-w-[220px]
            h-12
            cursor-pointer
            transition-all
            duration-300
            ease-in-out
            hover:scale-105
            hover:shadow-2xl
            hover:-translate-y-1
            hover:bg-[#c93c3c]
            active:scale-95
          "
        >
          Voltar
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="
            bg-primary
            text-white
            px-10
            py-2.5
            rounded-2xl
            font-bold
            min-w-[220px]
            h-12
            cursor-pointer
            transition-all
            duration-300
            ease-in-out
            hover:scale-105
            hover:shadow-2xl
            hover:-translate-y-1
            hover:brightness-110
            active:scale-95
            disabled:opacity-50
            disabled:cursor-not-allowed
            disabled:hover:scale-100
            disabled:hover:translate-y-0
          "
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
      </div>
    </>
  );
}

export default NewQuestion;