import HeaderComponent from "../components/HeaderComponent/HeaderComponent";
import { HiHeart } from "react-icons/hi";

function HOC(WrapperComponent) {
  return function InnerComponent() {
    return (
      <div className="min-h-screen flex flex-col">
        <HeaderComponent />
        <div className="flex-1">
          <WrapperComponent />
        </div>
        <footer className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-6 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="text-xl animate-glow">🪔</span>
              <p className="font-semibold text-lg">
                © 2025 Diwali Greeting App - All Rights Reserved by Vishal
              </p>
              <span className="text-xl animate-glow">🪔</span>
            </div>
            <div className="flex items-center justify-center space-x-1 text-sm opacity-90">
              <span>Made with</span>
              <HiHeart className="h-4 w-4 text-red-300 animate-pulse" />
              <span>for celebrating the Festival of Lights</span>
            </div>
          </div>
        </footer>
      </div>
    );
  };
}

export default HOC;
