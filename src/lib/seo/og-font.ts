/**
 * OG 이미지용 한글 폰트를 Google Fonts에서 필요한 글자만 받아온다.
 * User-Agent 없이 요청하면 Satori가 읽을 수 있는 TrueType을 돌려준다.
 */
export async function loadOgFont(
  text: string,
  weight: 400 | 700 = 700,
): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(cssUrl)).text();
    const fontUrl = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
    )?.[1];
    if (!fontUrl) return null;
    const res = await fetch(fontUrl);
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}
