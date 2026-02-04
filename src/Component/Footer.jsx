function Footer() {
  return (
    <footer className="bg-gray-100 border-t">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-gray-600">
        <p>
          © {new Date().getFullYear()} OSA HR Solutions Private Limited. All rights reserved.
        </p>

        <p>
          Powered by <span className="font-semibold text-blue-600">OSA HR Solutions</span> — Delivering modern and scalable web solutions.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
