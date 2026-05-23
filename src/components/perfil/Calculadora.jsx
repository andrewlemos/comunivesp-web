import { useState } from "react";

function CalculadoraMedia({ onClose }) {
  const Result = (a, b) => a * 0.4 + b * 0.6;

  const [media, setMedia] = useState(null);

  const [notaAva, setNotaAva] = useState(() =>
    Array(7).fill(""),
  );

  const [notaProva, setNotaProva] =
    useState("");

  const calcularMedia = () => {
    const avaNumbers = notaAva.map(
      (v) => parseFloat(v) || 0,
    );

    const avaAvg =
      avaNumbers.reduce(
        (s, x) => s + x,
        0,
      ) / avaNumbers.length;

    const m = Result(
      avaAvg,
      parseFloat(notaProva) || 0,
    );

    setMedia(m.toFixed(2));
  };

  const getStatusStyle = (media) => {
    return media >= 5
      ? "text-green-600 font-bold text-2xl mt-4 animate-pulse"
      : "text-red-600 font-bold text-2xl mt-4 animate-pulse";
  };

  const inputNoteAva = notaAva.map(
    (val, i) => (
      <label
        key={i}
        className="
          transition-all
          duration-300
          hover:scale-[1.02]
        "
      >
        <span className="block font-bold mb-1">
          Nota AVA {i + 1}:
        </span>

        <input
          type="number"
          placeholder="Nota AVA"
          max={10}
          min={0}
          step={0.01}
          value={val}
          onChange={(e) => {
            const next = [...notaAva];

            next[i] = e.target.value;

            setNotaAva(next);
          }}
          className="
            mb-2
            p-3
            rounded-xl
            w-full
            bg-white
            border
            border-gray-300
            outline-none
            transition-all
            duration-300
            focus:ring-4
            focus:ring-gray-300
            focus:border-black
            hover:shadow-lg
          "
        />
      </label>
    ),
  );

  return (
    <>
      <dialog
        open
        className="
          grid
          place-items-center
          fixed
          w-[90%]
          lg:w-[60%]
          h-[85%]
          m-auto
          border-2
          border-black
          p-6
          rounded-3xl
          top-1/2
          left-1/2
          transform
          -translate-x-1/2
          -translate-y-1/2
          bg-[#EEECEC]
          shadow-2xl
          z-[1000]
          animate-[fadeIn_0.4s_ease-in-out]
        "
      >
        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-full
            bg-white
            shadow-md
            cursor-pointer
            transition-all
            duration-300
            hover:bg-red-100
            hover:scale-110
            hover:rotate-90
            hover:shadow-xl
            active:scale-95
          "
        >
          <span className="text-2xl font-bold">
            &times;
          </span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full h-full">
          <div
            id="inputs"
            className="
              flex
              flex-col
              justify-center
              items-center
              border-r
              border-gray-300
              pr-4
            "
          >
            <div className="grid grid-cols-2 gap-4 w-full mb-4">
              {inputNoteAva}
            </div>

            <label
              className="
                block
                mb-4
                w-full
                transition-all
                duration-300
                hover:scale-[1.02]
              "
            >
              <span className="block font-bold mb-1">
                Nota prova regular:
              </span>

              <input
                type="number"
                placeholder="Nota da mesma matéria que do AVA"
                max={10}
                min={0}
                step={0.01}
                value={notaProva}
                onChange={(e) =>
                  setNotaProva(
                    e.target.value,
                  )
                }
                className="
                  mb-2
                  p-3
                  rounded-xl
                  w-full
                  bg-white
                  border
                  border-gray-300
                  outline-none
                  transition-all
                  duration-300
                  focus:ring-4
                  focus:ring-gray-300
                  focus:border-black
                  hover:shadow-lg
                "
              />
            </label>

            <button
              onClick={calcularMedia}
              className="
                mt-4
                px-8
                py-3
                bg-[#141313]
                text-white
                rounded-2xl
                font-bold
                cursor-pointer
                transition-all
                duration-300
                ease-in-out
                hover:scale-105
                hover:shadow-2xl
                hover:bg-[#2a2a2a]
                hover:-translate-y-1
                active:scale-95
              "
            >
              Calcular Média Final
            </button>
          </div>

          <div
            id="resultado"
            className="
              flex
              flex-col
              justify-center
              items-center
              text-center
            "
          >
            <h2 className="text-2xl font-bold mb-4">
              Sua média final é:
            </h2>

            {media && (
              <>
                <div
                  className="
                    bg-white
                    px-10
                    py-6
                    rounded-3xl
                    shadow-xl
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:shadow-2xl
                  "
                >
                  <p className="text-5xl font-bold text-black">
                    {media}
                  </p>

                  <p
                    className={getStatusStyle(
                      parseFloat(media),
                    )}
                  >
                    {parseFloat(media) >= 5
                      ? "👏 APROVADO"
                      : "🫏 REPROVADO"}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

export default CalculadoraMedia;