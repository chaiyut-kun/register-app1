import Image from "next/image";
import Link from "next/link";
import { Button } from "@mui/material";

export default function Home() {
  return (
      <div>
      <h1>Helloworld</h1>
      <Button variant="contained">
        <Link href="/sign-in">Sign-In</Link>
      </Button>
    </div>
  );
}
