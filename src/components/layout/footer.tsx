import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full py-6 border-t border-primary/20">
      <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <Link href="https://web-aura-phi.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-white no-underline hover:text-primary">
            WebAura
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
