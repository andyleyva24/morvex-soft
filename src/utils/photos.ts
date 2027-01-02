import type { CSSProperties } from 'react';

// Fotos de portada: src/assets/photos/inicio.jpg, nosotros.jpg y soluciones.jpg
// (también .jpeg, .png o .webp). Si no existe la foto, se usa el wallpaper.
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const heroPhoto = (name: string) => {
  const key = Object.keys(files).find((k) => new RegExp(`/${name}\\.(jpe?g|png|webp)$`).test(k));
  return key ? files[key] : undefined;
};

export const heroPhotoStyle = (name: string): CSSProperties | undefined => {
  const url = heroPhoto(name);
  return url ? ({ '--photo': `url("${url}")` } as CSSProperties) : undefined;
};
