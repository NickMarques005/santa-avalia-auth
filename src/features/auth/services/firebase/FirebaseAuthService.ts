import {
  getRedirectResult,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  UserCredential,
} from "firebase/auth";
import { FIREBASE_AUTH } from '@/resources/firebase/FirebaseConfig';
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";
import { UNISANTA_TENANT_ID } from "@/features/auth/constants/config/providerTenant.config";

export const firebaseAuthService = {
  /**
   * Faz login com email e senha (retorna o ID Token)
   */
  async loginWithEmailPassword(
    email: string,
    password: string,
  ): Promise<string> {
    const userCredential: UserCredential = await signInWithEmailAndPassword(
      FIREBASE_AUTH,
      email,
      password,
    );
    const idToken = await userCredential.user.getIdToken();
    return idToken;
  },

  /**
   * Inicia login com redirect (Google)
   * */
  startRedirectLoginWithGoogle(): void {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  signInWithRedirect(FIREBASE_AUTH, provider);
},

  /**
   * Inicia login com redirect (Microsoft)
   *  */
  startRedirectLoginWithMicrosoft(): void {
    const provider = new OAuthProvider("microsoft.com");
    provider.setCustomParameters({ prompt: "select_account" });
    signInWithRedirect(FIREBASE_AUTH, provider);
  },

  /**
   * Inicia login com redirect (Unisanta — Microsoft/Azure AD restrito ao tenant institucional)
   */
  startRedirectLoginWithUnisanta(): void {
    const provider = new OAuthProvider("microsoft.com");
    provider.setCustomParameters({
      prompt: "select_account",
      tenant: UNISANTA_TENANT_ID,
    });
    signInWithRedirect(FIREBASE_AUTH, provider);
  },

  /**
   * Recupera o resultado após o redirect (Google/Microsoft/Unisanta)
   *  */
  async getSSORedirectResult(): Promise<null | {
    idToken: string;
    credentials: SSOCredentials;
    providerId: string;
  }> {
    const result = await getRedirectResult(FIREBASE_AUTH);
    if (!result) return null;

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid,
      },
      providerId: result.providerId ?? "unknown",
    };
  },

  async popupLoginWithGoogle(): Promise<{
    idToken: string;
    credentials: SSOCredentials;
  }> {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await signInWithPopup(FIREBASE_AUTH, provider);

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid,
      },
    };
  },

  async popupLoginWithMicrosoft(): Promise<{
    idToken: string;
    credentials: SSOCredentials;
  }> {
    const provider = new OAuthProvider("microsoft.com"); // Provider da microsoft
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await signInWithPopup(FIREBASE_AUTH, provider);

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid,
      },
    };
  },

  /**
   * Login via popup (Unisanta — Microsoft/Azure AD restrito ao tenant institucional)
   */
  async popupLoginWithUnisanta(): Promise<{
    idToken: string;
    credentials: SSOCredentials;
  }> {
    const provider = new OAuthProvider("microsoft.com");
    provider.setCustomParameters({
      prompt: "select_account",
      tenant: UNISANTA_TENANT_ID,
    });
    const result = await signInWithPopup(FIREBASE_AUTH, provider);

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid,
      },
    };
  },

  /**
   * Faz logout do Firebase Client
   */
  async logoutFromFirebase(): Promise<void> {
    await signOut(FIREBASE_AUTH);
  },
};
