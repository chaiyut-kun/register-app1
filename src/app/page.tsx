import Image from "next/image";
import Link from "next/link";
import { Button, Grid } from "@mui/material";

export default function Home() {
  return (
      <>
        <Button sx={{mt:3}} variant="contained">
          <Link href="/sign-in">Sign-In</Link>
        </Button>
      </>
  );
}
