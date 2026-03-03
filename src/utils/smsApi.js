export const sendSmsByApi = async ({ to, message }) => {
  const apiUrl = import.meta.env.VITE_SMS_API_URL;
  const apiKey = import.meta.env.VITE_SMS_API_KEY;

  if (!apiUrl || !apiKey) {
    return { sent: false, reason: "missing_config" };
  }

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ to, message }),
  });

  if (!response.ok) {
    throw new Error("SMS API request failed");
  }

  const data = await response.json().catch(() => ({}));
  return { sent: true, data };
};
