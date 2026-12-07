import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

function ConnectionTest() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    async function checkConnection() {
      const { error } = await supabase.auth.getSession();
      if (error) {
        setStatus(`Connection failed: ${error.message}`);
      } else {
        setStatus("Supabase connected successfully!");
      }
    }

    checkConnection();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Connection Test</h1>
      <p className="mt-2">{status}</p>
    </div>
  );
}

export default ConnectionTest;