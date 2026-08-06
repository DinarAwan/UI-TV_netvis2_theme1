export async function getMessage(
  devicePath: string
) {
  const credentials = Buffer.from(
    `${process.env.TV_API_USER}:${process.env.TV_API_PASS}`
  ).toString("base64");

  const response = await fetch(
    `${process.env.TV_API_URL}/tv/message-links/device-path/${encodeURIComponent(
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