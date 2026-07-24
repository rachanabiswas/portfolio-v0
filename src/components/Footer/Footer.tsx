const Footer = () => {
  return (
    <footer className="text-muted-foreground border-t py-6 text-center text-sm">
      <div className="mx-auto max-w-7xl px-6">
        &copy; {new Date().getFullYear()} Rachana Biswas. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
