import React from "react";
import { Container } from "../index";

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <Container>
        <div className="py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} 10pShine Notes. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
