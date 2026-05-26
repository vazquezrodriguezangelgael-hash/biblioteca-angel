import { validateCoverFile } from "./validation";

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("No se pudo leer la imagen"));
    };
    reader.onerror = () => reject(new Error("Error al leer el archivo"));
    reader.readAsDataURL(file);
  });
}

export async function fileToCoverSrc(file: File): Promise<string> {
  const validation = validateCoverFile(file);
  if (!validation.ok) throw new Error(validation.message);
  return readFileAsDataUrl(file);
}
