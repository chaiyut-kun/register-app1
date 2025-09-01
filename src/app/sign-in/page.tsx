"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, TextField } from "@mui/material";
import { Button } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
} from "@mui/material";

function SignIn() {
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");

  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [passwordErrorTxt, setPasswordErrorTxt] = useState("");

  // for password visibility
  const [showPassword, setShowPassword] = React.useState(false);

  const [isClickSignIn, setIsClickSignIn] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  function OnSignInCick() {
    console.log("You Clicked Sign In");
    setIsClickSignIn((click) => !click);
  }

  useEffect(() => {
    try {
      // password length checking
      if (Password.length < 4 && Password.length > 0) {
        setPasswordErrorTxt("Password must be at least 4 characters long");
        setIsPasswordValid(true);
      } else {
        setIsPasswordValid(false);
        setPasswordErrorTxt("");
        setIsClickSignIn(false);
      }
    } catch (error) {
      console.log("Error!:", error);
    }
  }, [isClickSignIn]);

  return (
    <Card sx={{ maxWidth: 400, margin: "auto", my: 4 }}>
      <CardHeader>
        <h1 color="#000">Helloworld</h1>
      </CardHeader>
      <CardContent>
        {/* Email */}
        {/* <TextField
          required
          //   id="outlined-required"
          label="Required"
          //   defaultValue="Email"
          placeholder="Email"
        /> */}

        <FormControl sx={{ mb: 2 }} variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password">Email</InputLabel>
          <OutlinedInput id="outlined-adornment-password" label="Email" />
        </FormControl>

        <FormControl sx={{ mb: 2 }} variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password">
            Password
          </InputLabel>
          <OutlinedInput
            // id="outlined-adornment-password"
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                  //   onMouseDown={handleMouseDownPassword}
                  //   onMouseUp={handleMouseUpPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
        </FormControl>

        {/* username */}
        {/* <TextField
          label="Username"
          variant="outlined"
          fullWidth
          margin="normal"
          value={Username}
          onChange={(e) => setUsername(e.target.value)}
        ></TextField> */}

        <FormControl sx={{ mb: 2 }} variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password">
            Firstname
          </InputLabel>
          <OutlinedInput id="outlined-adornment-password" label="Firstname" />
        </FormControl>

        <FormControl sx={{ mb: 2 }} variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password">Sirname</InputLabel>
          <OutlinedInput id="outlined-adornment-password" label="Sirname" />
        </FormControl>

        {/* Date picker Birth date */}

        {/* Address */}

        {/* Province [API] */}

        {/* Gender */}

        {/* password */}
        {/* <TextField
          error={isPasswordValid}
          helperText={passwordErrorTxt}
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          margin="normal"
          value={Password}
          onChange={(e) => setPassword(e.target.value)}
        ></TextField> */}

        <Button variant="contained" onClick={OnSignInCick} fullWidth>
          Sign In
        </Button>
      </CardContent>
    </Card>
  );
}

export default SignIn;
