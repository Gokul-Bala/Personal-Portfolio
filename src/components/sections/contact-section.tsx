import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import ContactForm from "@/components/ui/contact-form";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { icon: Github, href: "https://github.com/Gokul-Bala", name: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/gokul-bala-937011214/", name: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/goku_x.9?igsh=MWt1ZWg2dmJmanBmeQ==", name: "Instagram" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-32 container mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold font-headline">Get In Touch</h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Have a project in mind or just want to say hi? Feel free to reach out.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col items-center justify-center">
            <div className="relative mb-8">
                <Mail className="w-32 h-32 text-primary animate-float" style={{ filter: "drop-shadow(0 0 10px hsl(var(--primary)))" }}/>
            </div>
            <p className="text-lg text-center text-muted-foreground mb-6">Connect with me on social media:</p>
            <div className="flex gap-6">
                {socialLinks.map((social) => (
                    <Button key={social.name} variant="outline" size="icon" asChild className="rounded-full w-14 h-14 border-primary/30 hover:bg-primary/20 hover:border-primary transition-all duration-300">
                        <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                            <social.icon className="w-6 h-6 text-primary" />
                        </a>
                    </Button>
                ))}
            </div>
        </div>
        <div className="glass-card rounded-xl p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
