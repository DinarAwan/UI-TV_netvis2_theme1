export async function getProfile(
  devicePath: string
) {

  //    console.log({
  //   TV_API_URL: process.env.TV_API_URL,
  //   TV_API_USER: process.env.TV_API_USER,
  //   TV_API_PASS: process.env.TV_API_PASS,
  // });
  const credentials = Buffer.from(
    `${process.env.TV_API_USER}:${process.env.TV_API_PASS}`
  ).toString("base64");

  const response = await fetch(
    `${process.env.TV_API_URL}/tv/profile/profile/${encodeURIComponent(
      devicePath
    )}`,
    {
      headers: {
        Authorization: `Basic ${credentials}`,
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch device");
  }

  return response.json();
}