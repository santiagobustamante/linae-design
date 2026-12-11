"use client";

import { useState, type FormEvent } from "react";
import { WHATSAPP_URL, contacto } from "@/content/site";

const motivos = ["Un proyecto", "Una colaboración", "Una oportunidad laboral", "Otra cosa"];

const campo =
  "t-texto w-full rounded-sm border border-ink/20 bg-cream px-4 py-3 placeholder:text-ink/40 focus:border-burgundy focus:outline-2 focus:outline-burgundy";

/**
 * Arma el mensaje y lo abre ya escrito en WhatsApp o en el correo de quien
 * visita: no hay servidor que lo guarde ni lo envíe por su cuenta.
 */
export default function FormularioContacto() {
  const [nombre, setNombre] = useState("");
  const [motivo, setMotivo] = useState(motivos[0]);
  const [mensaje, setMensaje] = useState("");

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const texto = `Hola, soy ${nombre.trim()}. Te escribo por ${motivo.toLowerCase()}.\n\n${mensaje.trim()}`;
    if (via === "correo") {
      const asunto = `${motivo} — ${nombre.trim()}`;
      window.location.href = `mailto:${contacto.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`;
    } else {
      window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <form onSubmit={enviar} className="flex flex-col gap-5 rounded-sm bg-paper p-5 sm:p-8">
      <h2 className="t-subtitulo text-burgundy">Escríbeme un mensaje</h2>

      <label className="flex flex-col gap-2">
        <span className="t-etiqueta">Tu nombre</span>
        <input required pattern=".*\S.*" autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} className={campo} />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="t-etiqueta mb-2">¿Sobre qué?</legend>
        <div className="flex flex-wrap gap-2">
          {motivos.map((m) => (
            <label
              key={m}
              className="t-aux cursor-pointer rounded-full border border-ink/20 px-4 py-2 transition-colors hover:border-burgundy has-checked:border-burgundy has-checked:bg-burgundy has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-burgundy"
            >
              <input type="radio" name="motivo" value={m} checked={motivo === m} onChange={() => setMotivo(m)} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className="t-etiqueta">Mensaje</span>
        <textarea required rows={5} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder="Cuéntame qué tienes en mente" className={campo} />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="whatsapp" className="t-etiqueta rounded-full bg-burgundy px-7 py-4 text-cream transition-colors hover:bg-ink">
          Enviar por WhatsApp
        </button>
        <button type="submit" value="correo" className="t-etiqueta rounded-full border border-burgundy px-7 py-4 text-burgundy transition-colors hover:bg-burgundy hover:text-cream">
          Enviar por correo
        </button>
      </div>
      <p className="t-aux text-ink/60">Se abrirá la aplicación con tu mensaje listo; solo falta darle enviar.</p>
    </form>
  );
}
