export const getValidImageUrl = (url: string | null | undefined) => {
  if (!url) return undefined;

  if (url.includes("drive.google.com/uc")) {
    const idMatch = url.match(/id=([^&]+)/);

    if (idMatch && idMatch[1]) {
      return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w100`;
      // return `https://drive.google.com/uc?export=view&id=${idMatch[1]}`;
    }
  } 
  return url;
};

export const getValidImageUrlV2 = (url: string | null | undefined) => {
  if (!url) return undefined;

  if (url.includes("drive.google.com/uc")) {
    const idMatch = url.match(/id=([^&]+)/);

    if (idMatch?.[1]) {
      return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w1000`;
    }
  }

  return url;
};
//helper video
export const getValidVideoUrl = (url: string | null | undefined): { type: 'iframe' | 'video'; src: string } | undefined => {
  if (!url) return undefined;

  if (url.includes("drive.google.com")) {
    const idMatch = url.match(/id=([^&]+)/) || url.match(/\/d\/([^/]+)/);
    if (idMatch && idMatch[1]) {
      return {
        type: 'iframe',
        src: `https://drive.google.com/file/d/${idMatch[1]}/preview`,
      };
    }
  }

  // URL biasa (S3, CDN, dll) — pakai <video> normal
  return { type: 'video', src: url };
};



// ke proxy backend, bukan langsung ke Drive
// export const getValidVideoUrl = (url: string | null | undefined): { type: 'iframe' | 'video'; src: string } | undefined => {
//   if (!url) return undefined;

//   if (url.includes("drive.google.com")) {
//     const idMatch = url.match(/id=([^&]+)/) || url.match(/\/d\/([^/]+)/);
//     if (idMatch && idMatch[1]) {
//       return {
//         type: 'video',
//         src: `/api/proxy-video?id=${idMatch[1]}`,
//       };
//     }
//   }

//   return { type: 'video', src: url };
// };

export function getImageOrDefault(value: string | null | undefined, fallback: string): string {
  const url = getValidImageUrlV2(value);
  return url && url.trim() !== "" ? url : fallback;
}