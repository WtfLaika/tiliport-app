import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import logo from "../assets/logo.svg";
import hamburgerLogo from "../assets/hamburger-menu.svg";
import { SubmitButton } from "../components/button";
import { useMemo } from "react";

export const Route = createRootRoute({
  component: () => {
    const isMobile = useMemo(
      () => window.innerWidth < 640,
      [window.innerWidth]
    );
    return (
      <>
        <div className="p-8 gradient flex items-center justify-between max-sm:block max-sm:px-4 max-sm:py-6 ">
          {!isMobile ? (
            <div className="flex max-sm:block">
              <Link to="/" className="[&.active]:font-bold">
                <img src={logo}></img>
              </Link>
              <Link to="/career" className="ml-18 mr-8 ">
                Career
              </Link>
              <Link to="/company">Company</Link>
            </div>
          ) : (
            <>
              <div className="flex justify-between align-bottom mb-2">
                <Link to="/" className="[&.active]:font-bold">
                  <img src={logo}></img>
                </Link>
                <img src={hamburgerLogo} />
              </div>
            </>
          )}
          <SubmitButton className="max-sm:w-full" />
        </div>
        <Outlet />
        <TanStackRouterDevtools />
      </>
    );
  },
});
