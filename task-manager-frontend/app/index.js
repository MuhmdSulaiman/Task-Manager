import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // Delay navigation until router is ready
    const timeout = setTimeout(() => {
      router.replace("/login");
    }, 50);

    return () => clearTimeout(timeout);
  }, []);

  return null;
}
