import Footer from "./Footer";
import Header from "./Header";

const Layout = ({ children }) => {
  return (
    <div className="container mx-auto px-10">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
