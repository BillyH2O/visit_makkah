/** Rend un texte saisi par un visiteur sans danger dans un e-mail HTML */
export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)
