const Footer = () => {
  return (
    <footer className="footer ">
      <p>&copy; {new Date().getFullYear()} PostIT. All rights reserved.</p>
      <p>
        <a href="mailto:hansel.delossantos@utas.edu.com">
          hansel.delossantos@utas.edu.com
        </a>
      </p>
    </footer>
  );
};

export default Footer;
