import React, {
  useState,
  useEffect,
} from "react";

import { useNavigate } from "react-router-dom";

import useAuth from "../../contexts/useAuth";

const backendUrl =
  import.meta.env.VITE_BACKEND_URL;

function ProfileForm() {
  const navigate = useNavigate();

  const { user, saveUser } =
    useAuth();

  const [userName, setUserName] =
    useState("");

  const [
    userAnoIngresso,
    setUserAnoIngresso,
  ] = useState("");

  const [userEixoId, setUserEixoId] =
    useState("");

  const [isSaving, setIsSaving] =
    useState(false);

  const [error, setError] =
    useState(null);

  const [eixos, setEixos] =
    useState([]);

  const [
    isLoadingEixos,
    setIsLoadingEixos,
  ] = useState(true);

  const [
    isLoadingUser,
    setIsLoadingUser,
  ] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${backendUrl}/perfil/usuario/${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem(
                "token",
              )}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error(
            "Erro ao buscar dados do usuário",
          );
        }

        const userData =
          await response.json();

        setUserName(userData.nome || "");

        setUserAnoIngresso(
          userData.anoIngresso || "",
        );

        setUserEixoId(
          userData.eixoId || "",
        );
      } catch (err) {
        setError(
          `Erro ao carregar dados do usuário: ${err.message}`,
        );
      } finally {
        setIsLoadingUser(false);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user]);

  useEffect(() => {
    const fetchEixos = async () => {
      try {
        const response = await fetch(
          `${backendUrl}/perfil/eixos`,
        );

        if (!response.ok) {
          throw new Error(
            `Erro ao buscar eixos: ${response.status} ${response.statusText}`,
          );
        }

        const data =
          await response.json();

        setEixos(data);
      } catch (err) {
        setError(
          `Erro ao carregar eixos: ${err.message}`,
        );
      } finally {
        setIsLoadingEixos(false);
      }
    };

    fetchEixos();
  }, []);

  const handleNameChange = (
    event,
  ) => {
    setUserName(event.target.value);
  };

  const handleYearChange = (
    event,
  ) => {
    const value =
      event.target.value;

    if (/^\d{0,4}$/.test(value)) {
      setUserAnoIngresso(value);
    }
  };

  const handleSubmit = async (
    event,
  ) => {
    event.preventDefault();

    setIsSaving(true);

    setError(null);

    try {
      const response = await fetch(
        `${backendUrl}/perfil/usuario/${user.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${localStorage.getItem(
              "token",
            )}`,
          },
          body: JSON.stringify({
            nome: userName,
            anoIngresso:
              userAnoIngresso,
            eixoId: userEixoId,
          }),
        },
      );

      if (!response.ok) {
        throw new Error(
          "Erro ao salvar perfil",
        );
      }

      const updatedUser =
        await response.json();

      saveUser(updatedUser);

      navigate(`/perfil/${user.id}`);
    } catch (err) {
      setError(
        "Erro ao salvar perfil. Tente novamente.",
      );

      console.error(
        "Erro ao salvar perfil:",
        err,
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl font-bold animate-pulse">
        Carregando...
      </div>
    );
  }

  if (
    isLoadingUser ||
    isLoadingEixos
  ) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl font-bold animate-pulse">
        Carregando dados do perfil...
      </div>
    );
  }

  return (
    <div className="m-4 max-w-4xl mx-auto">
      <h2 className="my-8 text-4xl font-bold">
        Seu Perfil:
      </h2>

      {error && (
        <div
          className="
            bg-red-100
            border
            border-red-400
            text-red-700
            px-4
            py-3
            rounded-2xl
            relative
            mb-6
            shadow-md
            animate-pulse
          "
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="
          bg-gray-100
          p-8
          rounded-3xl
          shadow-lg
          transition-all
          duration-300
          hover:shadow-2xl
        "
      >
        <label>
          <h2 className="my-5 text-2xl font-bold">
            Nome:
          </h2>
        </label>

        <input
          type="text"
          value={userName}
          onChange={handleNameChange}
          className="
            w-full
            p-4
            border
            border-gray-300
            rounded-2xl
            outline-none
            transition-all
            duration-300
            focus:ring-4
            focus:ring-red-200
            focus:border-red-400
            hover:shadow-lg
          "
          placeholder={
            user.nome ||
            "Digite seu nome"
          }
          required
        />

        <label>
          <h2 className="my-5 text-2xl font-bold">
            Eixo:
          </h2>
        </label>

        <select
          className="
            w-full
            bg-white
            rounded-2xl
            h-14
            px-4
            border
            border-gray-300
            outline-none
            transition-all
            duration-300
            focus:ring-4
            focus:ring-red-200
            focus:border-red-400
            hover:shadow-lg
            cursor-pointer
          "
          value={userEixoId}
          onChange={(e) =>
            setUserEixoId(
              e.target.value,
            )
          }
          required
          disabled={isLoadingEixos}
        >
          <option value="">
            {user.eixo
              ? user.eixo.nome
              : "Selecione um eixo"}
          </option>

          {eixos.map((eixo) => (
            <option
              key={eixo.id}
              value={eixo.id}
            >
              {eixo.nome}
            </option>
          ))}
        </select>

        {isLoadingEixos && (
          <p className="text-gray-500 mt-2 animate-pulse">
            Carregando eixos...
          </p>
        )}

        <label>
          <h2 className="my-5 text-2xl font-bold">
            Ano de ingresso:
          </h2>
        </label>

        <input
          type="number"
          value={userAnoIngresso}
          onChange={handleYearChange}
          min={2016}
          className="
            w-full
            p-4
            border
            border-gray-300
            rounded-2xl
            outline-none
            transition-all
            duration-300
            focus:ring-4
            focus:ring-red-200
            focus:border-red-400
            hover:shadow-lg
          "
          placeholder={
            user.anoIngresso ||
            "Digite seu ano de ingresso"
          }
          required
        />

        <button
          type="submit"
          disabled={isSaving}
          className="
            mt-8
            bg-[#141313]
            text-white
            rounded-2xl
            font-bold
            h-14
            w-full
            md:w-80
            cursor-pointer
            transition-all
            duration-300
            ease-in-out
            hover:scale-105
            hover:shadow-2xl
            hover:bg-[#2a2a2a]
            hover:-translate-y-1
            active:scale-95
            disabled:opacity-50
            disabled:cursor-not-allowed
            disabled:hover:scale-100
            disabled:hover:translate-y-0
          "
        >
          {isSaving
            ? "Salvando..."
            : "Salvar perfil"}
        </button>
      </form>
    </div>
  );
}

export default ProfileForm;