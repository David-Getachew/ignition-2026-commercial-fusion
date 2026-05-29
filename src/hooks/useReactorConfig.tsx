import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  defaultConfigId,
  getConfigById,
  type ConfigId,
  type ReactorConfig,
} from "../data/reactorConfigs";

interface ReactorConfigState {
  config: ReactorConfig;
  configId: ConfigId;
  setConfigId: (id: ConfigId) => void;
}

const ReactorConfigContext = createContext<ReactorConfigState | null>(null);

export function ReactorConfigProvider({ children }: { children: ReactNode }) {
  const [configId, setConfigIdState] = useState<ConfigId>(defaultConfigId);
  const config = getConfigById(configId);

  const setConfigId = useCallback((id: ConfigId) => {
    setConfigIdState(id);
  }, []);

  return (
    <ReactorConfigContext.Provider value={{ config, configId, setConfigId }}>
      {children}
    </ReactorConfigContext.Provider>
  );
}

export function useReactorConfig(): ReactorConfigState {
  const ctx = useContext(ReactorConfigContext);
  if (!ctx) {
    throw new Error("useReactorConfig must be used within ReactorConfigProvider");
  }
  return ctx;
}
