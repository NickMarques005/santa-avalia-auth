import { useModalManager } from "@/app/contexts/ui/ModalManagerContext";
import { Outlet } from "react-router-dom";
import ModalRenderer from "@/shared/components/modal/ModalRenderer";
import ScrollToTop from "@/shared/components/scroll/ScrollToTop";
import { Suspense } from "react";
import SessionLoader from "@/shared/components/loader/SessionLoader";

/**
 * Componente raiz da aplicação
 *
 * Onde funcionalidades globais são executadas na parte da UI
 */
const RootLayout = () => {
  const { modals } = useModalManager();

  return (
    <>
      {/* Componente para rolar a página para o topo ao navegar entre rotas */}
      <ScrollToTop />

      {/* Área principal da aplicação (rotas) */}
      <Suspense fallback={<SessionLoader showMessage={false} />}>
        <Outlet />
      </Suspense>

      {/* Renderizador de modais globais */}
      <ModalRenderer modals={modals} />
    </>
  );
};

export default RootLayout;
