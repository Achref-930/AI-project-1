import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Code2, Sparkles, Target } from "lucide-react";
import profileAvatar from "@/assets/profilepicAI.png";
import { ThemePaletteSwitcher } from "@/components/ThemePaletteSwitcher";

const Index = () => {
  return <main className="min-h-screen flex items-center justify-center px-6 py-12 bg-gradient-subtle relative overflow-hidden">
      <ThemePaletteSwitcher />
      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-primary opacity-10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-primary opacity-10 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Profile and intro */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6 py-0">
              <div className="relative inline-block">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-card">
                  <img src={profileAvatar} alt="Alex - Frontend Developer" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-primary rounded-full animate-pulse" />
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-tight text-left lg:text-7xl px-0 py-0">
                  Hey, I'm <span className="bg-gradient-primary bg-clip-text text-transparent">Achref</span>
                </h1>
                <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
                  Frontend Developer
                </p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                I craft beautiful, accessible, and performant web experiences. 
                Passionate about clean code, modern design systems, and creating digital products that truly make a difference.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-all shadow-soft hover:shadow-card hover:scale-105 duration-300">
                  <Mail className="mr-2 h-5 w-5" />
                  Get in Touch
                </Button>
                <Button size="lg" variant="outline" className="border-2 hover:bg-accent transition-all hover:scale-105 duration-300">
                  <Github className="mr-2 h-5 w-5" />
                  View Projects
                </Button>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-muted hover:bg-accent transition-all hover:scale-110 duration-300" aria-label="GitHub Profile">
                  <Github className="h-5 w-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-muted hover:bg-accent transition-all hover:scale-110 duration-300" aria-label="LinkedIn Profile">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="mailto:hello@example.com" className="p-3 rounded-lg bg-muted hover:bg-accent transition-all hover:scale-110 duration-300" aria-label="Email Contact">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Quick highlights */}
          <div className="space-y-6 animate-fade-in delay-200">
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">My Goal</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Building intuitive, scalable applications that solve real problems and delight users through thoughtful design and technical excellence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                    <Code2 className="h-6 w-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">What I Love</h3>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-muted hover:bg-accent transition-transform hover:scale-110 duration-200">React</Badge>
                      <Badge variant="secondary" className="bg-muted hover:bg-accent transition-transform hover:scale-110 duration-200">TypeScript</Badge>
                      <Badge variant="secondary" className="bg-muted hover:bg-accent transition-transform hover:scale-110 duration-200">UI/UX</Badge>
                      <Badge variant="secondary" className="bg-muted hover:bg-accent transition-transform hover:scale-110 duration-200">Performance</Badge>
                      <Badge variant="secondary" className="bg-muted hover:bg-accent transition-transform hover:scale-110 duration-200">Accessibility</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">Always Learning</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Constantly exploring new technologies, contributing to open source, and staying at the forefront of modern web development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>;
};
export default Index;