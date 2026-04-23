/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import LawTechLogo from './LawTechLogo';

export default function LoginPage() {
  const { signInWithGoogle } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError('Error al iniciar sesión. Por favor, intente de nuevo.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf9f6] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
      <div className="absolute -top-40 -right-40 w-[30rem] h-[30rem] bg-[#74572a]/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-[#2d1b0d]/5 rounded-full blur-[100px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-[1000px] w-full bg-white rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(45,27,13,0.15)] border border-[#d0c5b6]/20 overflow-hidden relative z-10 flex flex-col md:flex-row"
      >
        {/* Welcome Section */}
        <div className="md:w-3/5 p-12 lg:p-20 bg-[#1a1a1a] text-white flex flex-col justify-between relative overflow-hidden">
          {/* Custom Logo Background */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div 
              className="absolute inset-0 opacity-40 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80&w=2574")' }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#2d1b0d]/90 to-[#1a1a1a]/95" />
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <LawTechLogo size={600} />
            </div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-12">
              <LawTechLogo size={80} />
              <div>
                <h1 className="text-3xl font-serif italic text-white">LawTech</h1>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#d4af37]/60 font-bold">Atelier Digital</p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-serif italic mb-6">Bienvenido/a.</h2>
              <div className="space-y-6 text-white/80 leading-relaxed text-sm lg:text-base font-light">
                <p>
                  En este espacio encontrarás soluciones innovadoras para la automatización de procesos legales. 
                  Nuestro objetivo es simplificar y optimizar la gestión de documentos como actas, licitaciones y otros procedimientos administrativos.
                </p>
                <p>
                  A través de herramientas inteligentes, transformamos tareas complejas en procesos ágiles, seguros y eficientes, 
                  permitiéndote centrarte en lo que realmente importa.
                </p>
                <p className="font-serif italic text-lg text-[#d4af37]">
                  "La tecnología al servicio de la justicia."
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t border-white/10 flex items-center gap-8">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#d4af37]/60">Seguridad</span>
              <span className="text-xs font-medium">Cifrado de grado militar</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#d4af37]/60">Infraestructura</span>
              <span className="text-xs font-medium">Cloud Legally Certified</span>
            </div>
          </div>
        </div>

        {/* Login Section */}
        <div className="md:w-2/5 p-12 lg:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10 lg:hidden flex flex-col items-center text-center">
            <LawTechLogo size={100} />
            <h1 className="text-4xl font-serif italic text-[#74572a] mt-6">LawTech</h1>
          </div>

          <div className="space-y-10">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-[#1c1b1a] mb-3">Acceso Seguro</h3>
              <p className="text-sm text-[#4d463a]/60">
                Inicie sesión para acceder a su entorno de gestión automatizada.
              </p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs text-center font-medium"
              >
                {error}
              </motion.div>
            )}

            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-4 bg-[#2d1b0d] text-white py-4 lg:py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-[#4a2c16] transition-all shadow-xl active:scale-[0.98] disabled:opacity-50 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Continuar con Google
                </>
              )}
            </button>

            <div className="grid grid-cols-1 gap-6 pt-10 border-t border-[#d0c5b6]/20">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f7f3f0] flex items-center justify-center text-[#74572a]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-[#1c1b1a]">Protección de Datos</p>
                  <p className="text-[10px] text-[#4d463a]/60">Cumplimiento RGPD Estricto</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f7f3f0] flex items-center justify-center text-[#74572a]">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-[#1c1b1a]">Procesamiento IA</p>
                  <p className="text-[10px] text-[#4d463a]/60">Gemini 1.5 Pro habilitado</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <p className="text-[9px] text-[#4d463a]/40 font-medium uppercase tracking-widest">
              &copy; {new Date().getFullYear()} LawTech S.L. • V 2.4.0
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
