import { supabase } from "@/integrations/supabase/client";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import Layout from "@/components/Layout";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const navigate = useNavigate();

  // Redirection intelligente après connexion
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        // ON VÉRIFIE LE MARQUEUR DE PAIEMENT
        const isRedirectingFromCheckout = localStorage.getItem("redirect_to_checkout");
        
        if (isRedirectingFromCheckout === "true") {
          localStorage.removeItem("redirect_to_checkout"); // On nettoie le marqueur
          navigate("/paiement"); // Direction le paiement
        } else {
          navigate("/"); // Direction l'accueil par défaut
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <Layout>
      <div className="max-w-md mx-auto py-32 px-6">
        <h1 className="text-[14px] tracking-[0.4em] uppercase text-center mb-16 font-light text-foreground">
          Identification
        </h1>
        
        <Auth
          supabaseClient={supabase}
          appearance={{ 
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: 'black',
                  brandAccent: '#333',
                  inputBackground: 'transparent',
                  inputText: 'black',
                  inputBorder: '#e5e7eb',
                  inputPlaceholder: '#9ca3af',
                },
                radii: {
                  borderRadiusButton: '0px',
                  buttonBorderRadius: '0px',
                  inputBorderRadius: '0px',
                },
                space: {
                  buttonPadding: '14px 14px',
                  inputPadding: '12px 14px',
                },
                fonts: {
                  bodyFontFamily: `inherit`,
                  inputFontFamily: `inherit`,
                  buttonFontFamily: `inherit`,
                },
              }
            }
          }}
          providers={['google']}
          localization={{
            variables: {
              sign_in: { 
                email_label: 'Adresse e-mail', 
                password_label: 'Mot de passe', 
                button_label: 'Se connecter',
                link_text: "Vous avez déjà un compte ? Connectez-vous" 
              },
              sign_up: { 
                email_label: 'Adresse e-mail', 
                password_label: 'Mot de passe', 
                button_label: 'Créer un compte',
                link_text: "Vous n'avez pas de compte ? Inscrivez-vous" 
              },
              forgotten_password: {
                link_text: "Mot de passe oublié ?"
              }
            }
          }}
        />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .supabase-auth-ui_ui-button {
          text-transform: uppercase !important;
          letter-spacing: 0.2em !important;
          font-size: 10px !important;
          font-weight: 300 !important;
          transition: all 0.3s ease !important;
        }
        .supabase-auth-ui_ui-button:hover {
          opacity: 0.8;
        }
        .supabase-auth-ui_ui-input {
          font-size: 13px !important;
        }
      `}} />
    </Layout>
  );
}