import styles from "./SignUpPage.module.scss";
import AuthenticationHeader from "@/features/auth/components/AuthenticationHeader";
import SignUpForm from "./components/SignUpForm";
import { useUserRole } from "@/app/contexts/auth/UserRoleContext";
import { useResponsive } from "@/app/contexts/ui/ResponsiveContext";
import SignUpBackgroundSection from "./components/SignUpBackgroundSection";

const SignUpPage = () => {
  const { userRole, clearRole } = useUserRole();

  const { isMobileLargeDown } = useResponsive();
  const isMobile = isMobileLargeDown;
  const isAdmin = userRole === "administrador";

  const buttonScheme = isMobile ? "white" : isAdmin ? "blue" : "primary";

  return (
    <div className={`${styles.layoutWrapper} ${isMobile ? (isAdmin ? styles.gradientAdmin : styles.gradientRed) : ""}`}>
      <div className={styles.contentWrapper}>

        <section className={`${styles.formSection} ${isMobile ? styles.formSectionMobile : ""}`}>
          <AuthenticationHeader
            isMobile={isMobile}
            clearRoleVariant="outline"
            variant={isMobile ? "outline-white" : "outline-red"}
            buttonScheme={buttonScheme}
            showLabel={!isMobile}
            clearRole={clearRole}
          />
          <main className={styles.formMain}>
            <SignUpForm userRole={userRole} isMobile={isMobile} />
          </main>
        </section>

          <aside className={styles.backgroundSection}>
            <SignUpBackgroundSection userRole={userRole} />
          </aside>
      </div>
    </div>
  );
};

export default SignUpPage;