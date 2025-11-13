import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-card/30 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GraduationCap className="w-4 h-4 text-primary" />
            <span>Projeto acadêmico - Faculdade Descomplica</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Desenvolvido por <span className="font-semibold text-foreground">Caio Lima</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
