interface TranslateTextResponse {
  message: string;
}

export const translateTextUseCase = async (prompt: string, lang: string) => {
  try {
    const resp = await fetch(`${import.meta.env.VITE_GPT_API}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, lang }),
    });

    if (!resp.ok) throw new Error("The correction could not be made.");

    const data = (await resp.json()) as TranslateTextResponse;

    return {
      ok: true,
      message: data.message,
    };
  } catch (error) {
    return {
      ok: false,
      message: "The correction could not be made.",
    };
  }
};
