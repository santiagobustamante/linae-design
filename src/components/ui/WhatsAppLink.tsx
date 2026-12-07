import { WHATSAPP_URL, contacto } from "@/content/site";

/** El teléfono de contacto como enlace al chat de WhatsApp, en otra pestaña.
 * Es el canal principal de contacto: el pie y /contacto lo muestran con esto,
 * así el enlace, el aviso para lectores de pantalla y el estilo no se desfasan. */
export default function WhatsAppLink() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp al ${contacto.telefono} (se abre en otra pestaña)`}
      // py-1 con -my-1: el área táctil crece en alto sin mover el resto del diseño.
      className="inline-block -my-1 py-1 underline underline-offset-4 hover:text-burgundy"
    >
      {contacto.telefono}
    </a>
  );
}
