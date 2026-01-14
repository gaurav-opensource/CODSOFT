export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="container mx-auto text-center space-y-4">
        <h2 className="text-xl font-semibold text-white">Project Management Tool</h2>

        <p className="text-sm">
          © {new Date().getFullYear()} PM Tool — All Rights Reserved.
        </p>

        <div className="flex justify-center gap-6 text-gray-400">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
