"use client";
import React from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const Header = dynamic(() => import("@/components/common/header"), {
  ssr: false,
});

const ClientSideComponent = ({ children }) => {
  const pathname = usePathname();
  const excludeHeader = pathname.includes("/comics/");

  return (
    <>
      {!excludeHeader && <Header />}
      {children}
    </>
  );
};

export default ClientSideComponent;
