"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Github,
  Linkedin,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );

      // Section animations
      sectionsRef.current.forEach((section, index) => {
        if (section) {
          gsap.fromTo(
            section,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      // Card hover animations
      const cards = document.querySelectorAll(".hover-card");
      cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { scale: 1.02, duration: 0.3, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-background">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-center space-x-8">
            <a
              href="#hero"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Início
            </a>
            <a
              href="#objetivo"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Objetivo
            </a>
            <a
              href="#habilidades"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Habilidades
            </a>
            <a
              href="#experiencias"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Experiências
            </a>
            <a
              href="#tecnicas"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Técnicas
            </a>
            <a
              href="#formacao"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Formação
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center pt-20"
      >
        <div ref={heroRef} className="container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient">Nicolas André</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Desenvolvedor & Analista de TI
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-foreground">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Ilhabela, SP</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Phone className="w-5 h-5 text-primary" />
              <span>(12) 98707-4679</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Mail className="w-5 h-5 text-primary" />
              <span>nicolasandre32@gmail.com</span>
            </div>
          </div>
          <div className="flex justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              target="_blank"
              rel="noopener noreferrer"
            >
              <a href="mailto:nicolasandre32@gmail.com?subject=Contato%20Profissional&body=Olá%20Nicolas,">
                <Mail className="w-4 h-4 mr-2" />
                Contato
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Objetivo Profissional */}
      <section id="objetivo" className="py-20">
        <div className="container mx-auto px-6">
          <div ref={addToRefs} className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">
              <span className="text-gradient">Objetivo Profissional</span>
            </h2>
            <Card className="hover-card bg-card border-border">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-center">
                  Desenvolver minha carreira na área de tecnologia da
                  informação, colocando em prática meus conhecimentos de UI.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Habilidades Comportamentais */}
      <section id="habilidades" className="py-20">
        <div className="container mx-auto px-6">
          <div ref={addToRefs} className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">
              <span className="text-gradient">Habilidades Comportamentais</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Comunicação eficaz",
                "Adaptabilidade a novas tecnologias",
                "Gestão do tempo",
                "Aprendizado contínuo",
                "Facilidade para novas habilidades",
                "Noções de gestão de projetos",
              ].map((skill, index) => (
                <Card key={index} className="hover-card bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <p className="font-medium">{skill}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experiências */}
      <section id="experiencias" className="py-20">
        <div className="container mx-auto px-6">
          <div ref={addToRefs} className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">
              <span className="text-gradient">Experiências</span>
            </h2>
            <div className="space-y-8">
              <Card className="hover-card bg-card border-border">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary">
                      Estágio | Prefeitura de Ilhabela
                    </h3>
                    <Badge variant="secondary" className="w-fit">
                      02/2023 – 03/2025
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <p className="flex items-start gap-2">
                      <span className="text-primary mt-1">→</span>
                      <span>
                        Analista de suporte: manutenção de equipamentos,
                        atendimento remoto e presencial, organização de
                        relatórios técnicos com GLPI.
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-primary mt-1">→</span>
                      <span>
                        Atuação no setor de turismo: análise de dados,
                        gerenciamento de informações e criação de dashboards
                        para suporte à tomada de decisões.
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-card bg-card border-border">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary">
                      Monitor | Fatec
                    </h3>
                    <Badge variant="secondary" className="w-fit">
                      08/2022 – 11/2022
                    </Badge>
                  </div>
                  <p className="flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>
                      Auxílio em curso de inclusão digital para idosos:
                      adaptação ao uso de dispositivos, navegadores e pacote
                      Office, com comunicação clara e acessível.
                    </span>
                  </p>
                </CardContent>
              </Card>
              <Card className="hover-card bg-card border-border">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary">
                      Juiz | OBR
                    </h3>
                    <Badge variant="secondary" className="w-fit">
                      06/2025
                    </Badge>
                  </div>
                  <p className="flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>
                      Juiz na fase regional da Olimpíada Brasileira de Robótica
                      (OBR), contribuindo para a avaliação e acompanhamento das
                      equipes participantes.
                    </span>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades Técnicas */}
      <section id="tecnicas" className="py-20">
        <div className="container mx-auto px-6">
          <div ref={addToRefs} className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">
              <span className="text-gradient">Habilidades Técnicas</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="hover-card bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-4">
                    Produtividade & Dados
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Excel",
                      "Power BI",
                      "Power Query",
                      "MySQL",
                      "Office",
                      "Google Workspace",
                      "R",
                      "Python",
                    ].map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-card bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-4">
                    Infraestrutura
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Suporte Técnico",
                      "Manutenção",
                      "Instalação",
                      "Inventário TI",
                      "Helpdesk",
                      "Redes",
                    ].map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-card bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-4">
                    Design & Edição
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {["Photoshop", "After Effects", "Canva"].map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-card bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-4">UI/UX</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "HTML5",
                      "Tailwind CSS",
                      "Bootstrap",
                      "React.js",
                      "TypeScript",
                      "PHP",
                      "Figma",
                    ].map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Formação Acadêmica */}
      <section id="formacao" className="py-20">
        <div className="container mx-auto px-6">
          <div ref={addToRefs} className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">
              <span className="text-gradient">Formação Acadêmica</span>
            </h2>
            <Card className="hover-card bg-card border-border">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Gestão da Tecnologia da Informação
                </h3>
                <p className="text-lg text-muted-foreground">FATEC</p>
                <Badge variant="secondary" className="mt-4">
                  Graduado - 06/2025
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground mb-4">
            © 2025 Nicolas André. Desenvolvido com Next.js e Tailwind CSS.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <a
                href="https://www.linkedin.com/in/nicolas-andr%C3%A9-santos-778186255/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href="mailto:nicolasandre32@gmail.com?subject=Contato%20Profissional&body=Olá%20Nicolas,">
                <Mail className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
