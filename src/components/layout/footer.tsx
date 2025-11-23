const Footer = () => {
  return (
    <footer className="w-full py-6 border-t border-primary/20">
      <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Gokul Bala S Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
