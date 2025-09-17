import { useState } from "react";



export default function useCopyPaste(initialValue = "") {

  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setError(null);
    } catch (err) {
      setCopied(false);
      setError("Erreur lors de la copie");
      console.error(err);
    }
  };

  return { copy, copied, error };
}