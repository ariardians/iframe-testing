import { useEffect, useRef } from "react";

// Loads the Connect widget script into #connect-container; cleanup keeps StrictMode's double-mount from loading it twice.
export default function ConnectWidget() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://connect-enduser-dev.ifmsystems.com/widget/connect-widget.js";
    script.charset = "utf-8";
    script.dataset.franchise = "TOYO";
    script.dataset.market = "ES";
    script.dataset.locale = "es-es";
    document.body.appendChild(script);
    const container = ref.current;
    return () => {
      script.remove();
      if (container) container.innerHTML = "";
    };
  }, []);

  return <div id="connect-container" ref={ref} />;
}
