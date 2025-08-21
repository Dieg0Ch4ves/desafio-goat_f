import { Stack } from "@mui/material";
import type { ReactNode } from "react";
import Navbar from "../Navbar";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Stack padding={0} margin={0}>
      <Navbar />
      <Stack
        minHeight="100vh"
        width={"100%"}
        alignItems={"center"}
        justifyContent={"center"}
      >
        {children}
      </Stack>
    </Stack>
  );
};

export default Layout;
